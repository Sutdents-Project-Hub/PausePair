export type Lang = "zh" | "en";
export type Words = readonly [string, string];
export type Checkin = {
  mood: number | null;
  energy: number | null;
  sleep: number | null;
  minutes: number;
  mode: "solo" | "pair";
};
export type Activity = {
  id: string;
  title: Words;
  subtitle: Words;
  minutes: number;
  pair: boolean;
  quiet: boolean;
  art: string;
  steps: Words[];
};
export const activities: Activity[] = [
  {
    id: "cloud",
    title: ["把目光交給雲", "Cloud watching"],
    subtitle: [
      "放遠目光，讓思緒有一點空隙",
      "Let your eyes wander, give thoughts some space",
    ],
    minutes: 1,
    pair: false,
    quiet: true,
    art: "solo",
    steps: [
      [
        "坐穩，雙腳找個舒服的位置。可以看窗外，也可以看牆上一個點。",
        "Sit comfortably, feet supported. Look out a window or at a spot on the wall.",
      ],
      [
        "目光放遠，找三個不同的形狀。不必命名，也不用努力專注。",
        "Look into the distance. Notice three shapes. No need to name them or focus hard.",
      ],
      [
        "照自己的節奏眨眨眼，看看周圍。準備好時再回到課間。",
        "Blink at your own pace and notice the room. Return to your break when ready.",
      ],
    ],
  },
  {
    id: "shoulders",
    title: ["肩膀放個小假", "A shoulder holiday"],
    subtitle: ["坐著就能做的溫柔伸展", "A gentle stretch, right in your seat"],
    minutes: 2,
    pair: false,
    quiet: true,
    art: "solo",
    steps: [
      [
        "坐在穩固的椅子上，手自然放著。只做舒服的幅度。",
        "Sit on a stable chair, hands resting. Stay within a comfortable range.",
      ],
      [
        "輕輕抬起肩膀，再慢慢放下。做幾次，也可以只想像這個動作。",
        "Gently lift and release your shoulders a few times. Imagining the movement is fine too.",
      ],
      [
        "手掌鬆開，感受椅子的支撐。若不舒服就停止，安靜坐著也可以。",
        "Unclench your hands and notice the chair supporting you. Stop if uncomfortable; simply sitting is fine.",
      ],
    ],
  },
  {
    id: "senses",
    title: ["收集此刻的小事", "Little things, right here"],
    subtitle: ["用感官找到身邊的小細節", "Notice the small details around you"],
    minutes: 3,
    pair: false,
    quiet: true,
    art: "dusk",
    steps: [
      [
        "保持眼睛張開，找三樣看得到的東西，在心裡描述顏色。",
        "Keep your eyes open. Find three things you can see and notice their colors.",
      ],
      [
        "聽聽附近的兩種聲音；不方便聽時，可以看兩種材質。",
        "Notice two nearby sounds, or look for two different textures instead.",
      ],
      [
        "留意一個與椅子或衣服接觸的地方。沒有特別感覺也沒關係。",
        "Notice one point of contact with your chair or clothes. It is okay if nothing stands out.",
      ],
    ],
  },
  {
    id: "parallel",
    title: ["不用說話的陪伴", "Quiet company"],
    subtitle: ["各自看風景，一起留白", "Your own view, a little shared space"],
    minutes: 1,
    pair: true,
    quiet: true,
    art: "together",
    steps: [
      [
        "一起找個安全、舒服的位置坐下。彼此不用靠近，也不用對視。",
        "Find a safe, comfortable place to sit. No need to sit close or make eye contact.",
      ],
      [
        "各自選一個想看的地方，安靜待一會。任何人都能隨時停下。",
        "Each choose somewhere to look. Stay quietly for a moment. Either person can stop at any time.",
      ],
      [
        "準備好時，可以點頭、揮手，或直接回到自己的事。不必分享感受。",
        "When ready, nod, wave, or return to what you were doing. No feelings need to be shared.",
      ],
    ],
  },
  {
    id: "colors",
    title: ["找一樣的天空色", "Find a shared color"],
    subtitle: [
      "輪流指選，再一起找同色的東西",
      "Take turns choosing, then spot a match together",
    ],
    minutes: 3,
    pair: true,
    quiet: true,
    art: "together",
    steps: [
      [
        "坐著輪流指一樣有顏色的東西，讓對方看見。",
        "Stay seated. Take turns pointing to a colored object you can both see.",
      ],
      [
        "各自找一樣跟對方所指同色的東西，再指給對方看。",
        "Find something in the color your partner picked, then point it out.",
      ],
      [
        "指選其中一個顏色，一起找同色的東西。找不到也可點頭結束，想停就自己找。",
        "Point to choose one of the two colors and look for a match together. Nod to finish, or stop and look on your own.",
      ],
    ],
  },
  {
    id: "paper",
    title: ["紙上的小小旅行", "A tiny paper journey"],
    subtitle: [
      "一張紙，一條沒有目的的線",
      "One piece of paper, one wandering line",
    ],
    minutes: 5,
    pair: false,
    quiet: true,
    art: "dusk",
    steps: [
      [
        "有紙筆就準備好；沒有的話，用手指在掌心比劃也可以。",
        "Use paper and a pencil, or trace with a finger on your palm.",
      ],
      [
        "畫一條慢慢走的線，想停就停，想轉彎就轉彎。不用畫得好看。",
        "Draw a wandering line. Stop or turn whenever you like. It does not need to look good.",
      ],
      [
        "看看它像什麼，也可以什麼都不像。把紙收好或回收，這段時間屬於你。",
        "Notice what it resembles, or let it be just a line. Keep or recycle the paper. This moment is yours.",
      ],
    ],
  },
];
export const text = (words: Words, lang: Lang) => words[lang === "zh" ? 0 : 1];
export function recommend(c: Checkin, offset = 0, previousCompany?: string): Activity {
  const pool = activities.filter(
    (a) => a.pair === (c.mode === "pair") && a.minutes <= c.minutes,
  );
  const preferred = pool.find((a) => a.pair && a.id === previousCompany)?.id ?? (
    c.mode === "pair"
      ? c.energy !== null && c.energy >= 4
        ? "colors"
        : "parallel"
      : c.mood !== null && c.mood <= 2
        ? "senses"
        : c.energy !== null && c.energy <= 2
          ? "cloud"
          : c.energy !== null && c.energy >= 4
            ? "shoulders"
            : c.minutes >= 5
              ? "paper"
              : "cloud"
  );
  const ranked = [...pool].sort((a, b) => {
    const score = (x: Activity) => (x.id === preferred ? 20 : 0) + x.minutes;
    return score(b) - score(a);
  });
  return (
    ranked[offset % ranked.length] ??
    activities.find((a) => a.pair === (c.mode === "pair"))!
  );
}
export function invitation(a: Activity, lang: Lang) {
  return lang === "zh"
    ? `要不要一起花 ${a.minutes} 分鐘「${a.title[0]}」？不用聊心事，也可以隨時停下。不方便也完全沒關係。`
    : `Want to take ${a.minutes} minutes for “${a.title[1]}” together? No personal questions, and we can stop anytime. It is completely okay to pass.`;
}
export const companyAnswers = {
  yes: ["有", "Yes"],
  no: ["沒有", "No"],
  unsure: ["不確定", "Not sure"],
} as const satisfies Record<string, Words>;
export type CompanyAnswer = keyof typeof companyAnswers;

export type Entry = {
  id: string;
  at: string;
  activity: string;
  pair: boolean;
  before: number | null;
  after: number | null;
  energy: number | null;
  sleep: number | null;
  completed: boolean;
  company?: CompanyAnswer;
};
export const KEY = "pausepair.records.v1";
const rating = (v: unknown) =>
  v === null || (Number.isInteger(v) && Number(v) >= 1 && Number(v) <= 5);
export function validEntry(x: unknown): x is Entry {
  if (!x || typeof x !== "object") return false;
  const v = x as Entry;
  return (
    typeof v.id === "string" &&
    v.id.length < 100 &&
    typeof v.at === "string" &&
    Number.isFinite(Date.parse(v.at)) &&
    activities.some((a) => a.id === v.activity && a.pair === v.pair) &&
    rating(v.before) &&
    rating(v.after) &&
    (v.energy === null ||
      (Number.isInteger(v.energy) && v.energy >= 1 && v.energy <= 5)) &&
    (v.sleep === null ||
      (typeof v.sleep === "number" &&
        Number.isFinite(v.sleep) &&
        v.sleep >= 0 &&
        v.sleep <= 24)) &&
    typeof v.completed === "boolean" &&
    (v.company === undefined ||
      (v.pair &&
        v.completed &&
        (v.company === "yes" || v.company === "no" || v.company === "unsure")))
  );
}
export function decode(raw: string | null): Entry[] {
  if (raw === null) return [];
  const x = JSON.parse(raw);
  if (
    x?.version !== 1 ||
    !Array.isArray(x.entries) ||
    x.entries.length > 1000 ||
    !x.entries.every(validEntry)
  )
    throw Error("Invalid records");
  return x.entries;
}
export function persist(storage: Pick<Storage, "setItem">, entries: Entry[]) {
  try {
    storage.setItem(KEY, JSON.stringify({ version: 1, entries }));
    return true;
  } catch {
    return false;
  }
}
export function lastSeven(entries: Entry[], now = new Date()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 6);
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(start);
    day.setDate(day.getDate() + i);
    const rows = entries.filter((e) => {
      const d = new Date(e.at);
      return (
        d.getFullYear() === day.getFullYear() &&
        d.getMonth() === day.getMonth() &&
        d.getDate() === day.getDate() &&
        d <= now
      );
    });
    const avg = (values: number[]) =>
      values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
    return {
      day,
      rows,
      mood: avg(rows.flatMap((e) => (e.before === null ? [] : [e.before]))),
      sleep: avg(rows.flatMap((e) => (e.sleep === null ? [] : [e.sleep]))),
    };
  });
}
export function stats(entries: Entry[], now = new Date()) {
  const rows = lastSeven(entries, now).flatMap((d) => d.rows);
  const changes = rows.filter(
    (e) => e.completed && e.before !== null && e.after !== null,
  );
  const pairs = rows.filter((e) => e.completed && e.pair);
  const answered = pairs.filter((e) => e.company !== undefined);
  return {
    count: rows.filter((e) => e.completed).length,
    pairs: pairs.length,
    company: {
      yes: answered.filter((e) => e.company === "yes").length,
      answered: answered.length,
      unanswered: pairs.length - answered.length,
    },
    change: changes.length
      ? changes.reduce((sum, e) => sum + e.after! - e.before!, 0) /
        changes.length
      : null,
    changeCount: changes.length,
  };
}
export function recentCompanyActivity(entries: Entry[], now = new Date()) {
  const latest = lastSeven(entries, now)
    .flatMap(({ rows }) => rows)
    .filter((entry) => entry.pair && entry.completed && entry.company !== undefined)
    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0];
  return latest?.company === "yes" ? latest.activity : undefined;
}

export function remaining(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

// Four independent cards: two copies of each existing pair activity.
export const tableActivities = ["parallel", "colors"].map(
  (id) => activities.find((activity) => activity.id === id)!,
);
export const paperActivities = tableActivities.flatMap((activity) => [activity, activity]);
