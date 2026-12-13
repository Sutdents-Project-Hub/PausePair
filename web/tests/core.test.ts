import { test } from "node:test";
import assert from "node:assert/strict";
import {
  activities,
  recommend,
  recentCompanyActivity,
  invitation,
  decode,
  persist,
  lastSeven,
  stats,
  remaining,
  KEY,
  type Entry,
  type Checkin,
} from "../lib/core.ts";
const input: Checkin = {
  mood: 3,
  energy: 3,
  sleep: null,
  minutes: 3,
  mode: "solo",
};
const now = new Date(2026, 11, 13, 12);
const row: Entry = {
  id: "fixture",
  at: now.toISOString(),
  activity: "parallel",
  pair: true,
  before: 2,
  after: 4,
  energy: 2,
  sleep: 8.5,
  completed: true,
};
test("six complete bilingual, seated activities with 3 steps", () => {
  assert.equal(activities.length, 6);
  for (const a of activities) {
    assert.ok(a.minutes >= 1 && a.minutes <= 5);
    assert.equal(a.steps.length, 3);
    for (const step of a.steps) assert.ok(step[0] && step[1]);
  }
});
test("recommendations respect all supported time and company combinations", () => {
  for (const mode of ["solo", "pair"] as const)
    for (const minutes of [1, 2, 3, 5])
      for (const energy of [null, 1, 5]) {
        const a = recommend({ ...input, mode, minutes, energy });
        assert.equal(a.pair, mode === "pair");
        assert.ok(a.minutes <= minutes);
      }
});
test("one minute shared break never silently becomes solo", () => {
  assert.equal(
    recommend({ ...input, minutes: 1, mode: "pair" }).id,
    "parallel",
  );
});
test("mood and energy actually change recommendations", () => {
  assert.notEqual(
    recommend({ ...input, mood: 1 }).id,
    recommend({ ...input, mood: 5 }).id,
  );
  assert.notEqual(
    recommend({ ...input, energy: 1 }).id,
    recommend({ ...input, energy: 5 }).id,
  );
});
test("alternative cycles within eligible options", () => {
  assert.notEqual(recommend(input).id, recommend(input, 1).id);
  assert.equal(recommend({ ...input, minutes: 1 }, 1).id, "cloud");
});
test("invitations only contain activity, duration and consent, with no check-in", () => {
  for (const lang of ["zh", "en"] as const) {
    const words = invitation(activities[3], lang);
    assert.ok(words.includes("1"));
    assert.ok(!words.includes("8.5"));
    assert.ok(!words.includes("fixture"));
    assert.ok(!words.includes(row.at));
  }
});
test("no records is truly empty and has no synthetic trends", () => {
  assert.deepEqual(decode(null), []);
  assert.ok(
    lastSeven([], now).every(
      (d) => d.rows.length === 0 && d.mood === null && d.sleep === null,
    ),
  );
  assert.deepEqual(stats([], now), {
    count: 0,
    pairs: 0,
    change: null,
    changeCount: 0,
    company: { yes: 0, answered: 0, unanswered: 0 },
  });
});
test("explicit persistence round trips versioned records", () => {
  let stored = "";
  assert.equal(
    persist(
      {
        setItem: (key, v) => {
          assert.equal(key, KEY);
          stored = v;
        },
      },
      [row],
    ),
    true,
  );
  assert.deepEqual(decode(stored), [row]);
});
test("quota and denied storage fail without pretending success", () => {
  assert.equal(
    persist(
      {
        setItem: () => {
          throw Error("quota");
        },
      },
      [row],
    ),
    false,
  );
});
test("bad JSON, unsupported versions and incorrect shapes are rejected", () => {
  for (const data of [
    "broken",
    "{}",
    "null",
    '{"version":2,"entries":[]}',
    JSON.stringify({ version: 1, entries: [{}] }),
  ])
    assert.throws(() => decode(data));
});
test("sleep, mood, energy and activity schema boundaries are enforced", () => {
  for (const patch of [
    { sleep: -1 },
    { sleep: 25 },
    { sleep: "8" },
    { before: 0 },
    { after: 6 },
    { energy: 2.5 },
    { activity: "unknown" },
    { pair: false },
    { completed: "yes" },
    { at: "bad" },
  ])
    assert.throws(() =>
      decode(JSON.stringify({ version: 1, entries: [{ ...row, ...patch }] })),
    );
  for (const sleep of [0, 24, null])
    assert.equal(
      decode(JSON.stringify({ version: 1, entries: [{ ...row, sleep }] }))
        .length,
      1,
    );
});
test("skipped check-in remains null with no default values", () => {
  const skipped = { ...row, before: null, energy: null, sleep: null };
  assert.deepEqual(decode(JSON.stringify({ version: 1, entries: [skipped] })), [
    skipped,
  ]);
  assert.equal(stats([skipped], now).change, null);
});
test("seven local calendar days exclude older and future entries", () => {
  const old = new Date(now);
  old.setDate(old.getDate() - 7);
  const future = new Date(now);
  future.setMinutes(future.getMinutes() + 1);
  assert.equal(
    stats(
      [
        row,
        { ...row, id: "old", at: old.toISOString() },
        { ...row, id: "future", at: future.toISOString() },
      ],
      now,
    ).count,
    1,
  );
});
test("daily averages keep zero sleep and omit missing ratings", () => {
  const d = lastSeven(
    [row, { ...row, id: "second", before: null, sleep: 0 }],
    now,
  ).at(-1)!;
  assert.equal(d.mood, 2);
  assert.equal(d.sleep, 4.25);
});
test("stopped early is not completed, shared success or change evidence", () => {
  assert.deepEqual(stats([{ ...row, completed: false }], now), {
    count: 0,
    pairs: 0,
    change: null,
    changeCount: 0,
    company: { yes: 0, answered: 0, unanswered: 0 },
  });
});
test("change denominator only counts matched finished answers", () => {
  assert.deepEqual(
    stats(
      [
        row,
        { ...row, id: "missing", after: null },
        { ...row, id: "stop", completed: false },
      ],
      now,
    ),
    { count: 2, pairs: 2, change: 2, changeCount: 1, company: { yes: 0, answered: 0, unanswered: 2 } },
  );
});
test("countdown uses deadlines, catches up after background throttling, clamps to zero", () => {
  assert.equal(remaining(61000, 1000), 60);
  assert.equal(remaining(61000, 30001), 31);
  assert.equal(remaining(61000, 62000), 0);
});

test("paper cards reuse the two pair activities, twice each, with bilingual steps", async () => {
  const { paperActivities, tableActivities } = await import("../lib/core.ts");
  assert.deepEqual(tableActivities.map(a => [a.id, a.minutes]), [["parallel", 1], ["colors", 3]]);
  assert.deepEqual(paperActivities, tableActivities.flatMap(a => [a, a]));
  assert.deepEqual(paperActivities.map(a => a.minutes), [1, 1, 3, 3]);
  assert.deepEqual(paperActivities.map(a => a.id), ["parallel", "parallel", "colors", "colors"]);
  for (const a of paperActivities) {
    assert.equal(a, activities.find(item => item.id === a.id));
    assert.equal(a.pair, true);
    assert.equal(a.steps.length, 3);
    for (const step of a.steps) assert.ok(step.every(value => value.length > 0));
  }
});

test("old records and all three optional company answers round trip together", () => {
  const entries: Entry[] = [
    row,
    { ...row, id: "yes", company: "yes" },
    { ...row, id: "no", company: "no" },
    { ...row, id: "unsure", company: "unsure" },
  ];
  let stored = "";
  assert.ok(persist({ setItem: (_key, raw) => { stored = raw; } }, entries));
  assert.deepEqual(decode(stored), entries);
  for (const patch of [
    { activity: "cloud", pair: false, company: "yes" },
    { completed: false, company: "yes" },
    { company: "" },
    { company: null },
    { company: 1 },
  ]) {
    assert.throws(() =>
      decode(JSON.stringify({ version: 1, entries: [{ ...row, ...patch }] })),
    );
  }
});

test("company counts use answered completed pairs, including no and unsure in the denominator", () => {
  const oldest = new Date(now);
  oldest.setDate(oldest.getDate() - 6);
  oldest.setHours(0, 0, 0, 0);
  const justBefore = new Date(+oldest - 1);
  const future = new Date(+now + 1);
  assert.deepEqual(
    stats([
      row,
      { ...row, id: "yes", company: "yes", at: oldest.toISOString() },
      { ...row, id: "no", company: "no" },
      { ...row, id: "unsure", company: "unsure" },
      { ...row, id: "stop", completed: false },
      { ...row, id: "solo", activity: "cloud", pair: false },
      { ...row, id: "old", company: "yes", at: justBefore.toISOString() },
      { ...row, id: "future", company: "yes", at: future.toISOString() },
    ], now).company,
    { yes: 1, answered: 3, unanswered: 1 },
  );
});

test("recent feedback can reorder only eligible pair activities, with alternatives intact", () => {
  const older = new Date(+now - 1000).toISOString();
  const positive: Entry = { ...row, at: older, activity: "colors", company: "yes" };
  const recent = recentCompanyActivity([row, positive], now);
  assert.equal(recent, "colors");
  assert.equal(recommend({ ...input, mode: "pair" }, 0, recent).id, "colors");
  assert.equal(recommend({ ...input, mode: "pair" }, 1, recent).id, "parallel");
  assert.equal(recommend({ ...input, mode: "pair", minutes: 1 }, 0, recent).id, "parallel");
  assert.equal(recommend(input, 0, recent).pair, false);
  for (const company of ["no", "unsure"] as const)
    assert.equal(recentCompanyActivity([positive, { ...row, company }], now), undefined);
  const old = new Date(now);
  old.setDate(old.getDate() - 7);
  assert.equal(recentCompanyActivity([{ ...positive, at: old.toISOString() }], now), undefined);
  assert.equal(recentCompanyActivity([{ ...positive, at: new Date(+now + 1).toISOString() }], now), undefined);
});
