import { test } from "node:test";
import assert from "node:assert/strict";
import { readTabMode, writeHandoff, writePublicMode } from "../lib/tab-mode.ts";

function fakeSession() {
  const entries = new Map<string, string>();
  const storage = {
    getItem: (key: string) => entries.get(key) ?? null,
    setItem: (key: string, value: string) => { entries.set(key, value); },
    removeItem: (key: string) => { entries.delete(key); },
  };
  return { entries, storage, getSession: () => storage };
}

test("public mode restores its active and next-user states in the same tab", () => {
  const { entries, getSession } = fakeSession();
  assert.equal(readTabMode(getSession), "personal");
  assert.equal(writePublicMode("active", getSession), true);
  assert.equal(readTabMode(getSession), "active");
  assert.equal(readTabMode(fakeSession().getSession), "personal");
  assert.equal(writePublicMode("next", getSession), true);
  assert.equal(readTabMode(getSession), "next");
  assert.deepEqual([...entries], [["pausepair.public", "next"]]);
  assert.equal(writePublicMode("active", getSession), true);
  assert.equal(writePublicMode("personal", getSession), true);
  assert.equal(readTabMode(getSession), "personal");
});

test("unavailable storage does not report a personal session or claim to persist public mode", () => {
  const unavailable = () => { throw new Error("storage blocked"); };
  assert.equal(readTabMode(unavailable), "unavailable");
  assert.equal(writePublicMode("active", unavailable), false);
  assert.equal(writePublicMode("next", unavailable), false);
  assert.equal(writePublicMode("personal", unavailable), false);
});

test("ignored public mode writes or clears fail read-back", () => {
  const { storage, getSession } = fakeSession();
  const ignoresWrite = () => ({ ...storage, setItem: () => {} });
  assert.equal(writePublicMode("active", ignoresWrite), false);
  assert.equal(writePublicMode("active", getSession), true);
  const ignoresClear = () => ({ ...storage, removeItem: () => {} });
  assert.equal(writePublicMode("personal", ignoresClear), false);
  assert.equal(readTabMode(getSession), "active");
});

test("a verification error after a clear attempts to restore public mode", () => {
  const { storage, getSession } = fakeSession();
  writePublicMode("active", getSession);
  let removed = false;
  const failsVerification = () => ({
    ...storage,
    getItem(key: string) {
      if (removed) throw new Error("read blocked");
      return storage.getItem(key);
    },
    removeItem(key: string) {
      storage.removeItem(key);
      removed = true;
    },
  });
  assert.equal(writePublicMode("personal", failsVerification), false);
  assert.equal(readTabMode(getSession), "active");
});

test("the legacy personal handoff flag still prevents a personal view after reload", () => {
  const { storage, getSession } = fakeSession();
  storage.setItem("pausepair.shared", "1");
  assert.equal(readTabMode(getSession), "handoff");
  assert.equal(writePublicMode("personal", getSession), false);
  assert.equal(writeHandoff(false, getSession), true);
  assert.equal(readTabMode(getSession), "personal");
  assert.equal(writeHandoff(true, getSession), true);
  assert.equal(readTabMode(getSession), "handoff");
});
