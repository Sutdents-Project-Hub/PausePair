const PUBLIC_KEY = "pausepair.public";
const HANDOFF_KEY = "pausepair.shared";

type Session = () => Pick<Storage, "getItem" | "setItem" | "removeItem">;
const session: Session = () => window.sessionStorage;
type TabMode = "personal" | "handoff" | "active" | "next";

export function readTabMode(getSession = session): TabMode | "unavailable" {
  try {
    const storage = getSession();
    const publicMode = storage.getItem(PUBLIC_KEY);
    if (publicMode === "active" || publicMode === "next") return publicMode;
    return storage.getItem(HANDOFF_KEY) === "1" ? "handoff" : "personal";
  } catch {
    return "unavailable";
  }
}

/** A successful write must survive a read-back. The caller keeps the current
 * page restricted when the browser cannot confirm the change. */
export function writePublicMode(mode: "active" | "next" | "personal", getSession = session): boolean {
  try {
    const storage = getSession();
    if (mode !== "personal") {
      storage.setItem(PUBLIC_KEY, mode);
      return storage.getItem(PUBLIC_KEY) === mode;
    }
    // Verify access before attempting to remove the restriction.
    if (storage.getItem(HANDOFF_KEY) === "1") return false;
    storage.getItem(PUBLIC_KEY);
    storage.removeItem(PUBLIC_KEY);
    return storage.getItem(PUBLIC_KEY) === null;
  } catch {
    if (mode === "personal") {
      try {
        getSession().setItem(PUBLIC_KEY, "active");
      } catch {}
    }
    return false;
  }
}

export function writeHandoff(locked: boolean, getSession = session): boolean {
  try {
    const storage = getSession();
    if (locked) storage.setItem(HANDOFF_KEY, "1");
    else storage.removeItem(HANDOFF_KEY);
    return storage.getItem(HANDOFF_KEY) === (locked ? "1" : null);
  } catch {
    return false;
  }
}
