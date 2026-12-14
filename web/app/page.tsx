"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Sun,
  Clock,
  Users,
  Settings,
  X,
  Check,
  Copy,
  Pause,
  Play,
  Sparkles,
  Trash2,
  BookOpen,
  Printer,
} from "lucide-react";
import {
  activities,
  text,
  recommend,
  recentCompanyActivity,
  companyAnswers,
  invitation,
  decode,
  persist,
  lastSeven,
  stats,
  remaining,
  KEY,
  type Lang,
  type Checkin,
  type Entry,
  type Activity,
  type CompanyAnswer,
} from "../lib/core";
import { readTabMode, writeHandoff, writePublicMode } from "../lib/tab-mode";
import { PaperCards } from "./paper-cards";

type Screen =
  | "today"
  | "library"
  | "review"
  | "recommend"
  | "invite"
  | "handoff"
  | "declined"
  | "run"
  | "return"
  | "next"
  | "result"
  | "settings"
  | "loading"
  | "paper";
const companyOptions = ["yes", "no", "unsure"] as const;
const moodWords = [
  ["很低落", "有點累", "還可以", "輕鬆些", "很不錯"],
  ["Very low", "A bit low", "Okay", "Lighter", "Feeling good"],
];
function Face({ value }: { value: number }) {
  return (
    <svg viewBox="0 0 56 52" aria-hidden="true">
      <path
        d="M13 42C2 40 1 28 9 23C4 10 18 4 25 10C35 0 49 10 45 21C58 26 53 42 43 43Z"
        fill="currentColor"
      />
      <g fill="#30314e">
        <ellipse cx="21" cy="25" rx="1.8" ry={value === 1 ? 1 : 2.5} />
        <ellipse cx="35" cy="25" rx="1.8" ry={value === 1 ? 1 : 2.5} />
      </g>
      <path
        d={
          value < 3
            ? "M24 35 Q28 30 32 35"
            : value === 3
              ? "M24 33h8"
              : "M23 31 Q28 38 33 31"
        }
        stroke="#30314e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="15" cy="31" rx="4" ry="2" fill="#dc9a91" opacity=".65" />
      <ellipse cx="40" cy="31" rx="4" ry="2" fill="#dc9a91" opacity=".65" />
    </svg>
  );
}
function Mood({
  value,
  onChange,
  lang,
  disabled = false,
}: {
  value: number | null;
  onChange: (n: number | null) => void;
  lang: Lang;
  disabled?: boolean;
}) {
  return (
    <div
      className="moods"
      role="group"
      aria-label={lang === "zh" ? "現在的心情" : "Current mood"}
    >
      {moodWords[lang === "zh" ? 0 : 1].map((label, i) => (
        <button
          disabled={disabled}
          key={i}
          className={value === i + 1 ? "mood chosen" : "mood"}
          aria-pressed={value === i + 1}
          onClick={() => onChange(value === i + 1 ? null : i + 1)}
        >
          <Face value={i + 1} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
function Cards({
  items,
  lang,
  onSelect,
}: {
  items: Activity[];
  lang: Lang;
  onSelect: (a: Activity) => void;
}) {
  return (
    <div className="activity-grid">
      {items.map((a) => (
        <button
          className="activity-card"
          key={a.id}
          onClick={() => onSelect(a)}
        >
          <div className={"card-art " + a.art}>
            <img
              src={"/art/" + a.art + ".svg"}
              alt=""
              width="320"
              height="240"
            />
            <span className="time">
              <Clock size={14} />
              {a.minutes} {lang === "zh" ? "分鐘" : "min"}
            </span>
          </div>
          <div className="card-content">
            <small>
              {a.pair
                ? lang === "zh"
                  ? "兩個人"
                  : "Together"
                : lang === "zh"
                  ? "一個人"
                  : "On your own"}{" "}
              ·{" "}
              {a.quiet
                ? lang === "zh"
                  ? "不用說話"
                  : "No talking needed"
                : lang === "zh"
                  ? "可用手勢"
                  : "Gestures welcome"}
            </small>
            <h2>
              {text(a.title, lang)}
              <ArrowRight size={19} />
            </h2>
            <p>{text(a.subtitle, lang)}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const [screen, setScreen] = useState<Screen>("loading");
  const [checkin, setCheckin] = useState<Checkin>({
    mood: null,
    energy: null,
    sleep: null,
    minutes: 3,
    mode: "solo",
  });
  const [sleepInput, setSleepInput] = useState("");
  const [offset, setOffset] = useState(0);
  const [activity, setActivity] = useState<Activity>(activities[0]);
  const [records, setRecords] = useState<Entry[]>([]);
  const [storageError, setStorageError] = useState(false);
  const [corrupt, setCorrupt] = useState(false);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("all");
  const [source, setSource] = useState<Screen>("today");
  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const deadline = useRef(0);
  const [completed, setCompleted] = useState(false);
  const [after, setAfter] = useState<number | null>(null);
  const [pairAccepted, setPairAccepted] = useState(false);
  const [company, setCompany] = useState<CompanyAnswer | null>(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState<"clear" | string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const scroll = useRef<Record<string, number>>({});
  const [shared, setShared] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [publicDevice, setPublicDevice] = useState(false);
  const [modeError, setModeError] = useState(false);
  const exitDialog = useRef<HTMLDialogElement>(null);
  const canAccessRecords = useRef(false);
  function load() {
    if (!canAccessRecords.current) return;
    try {
      setRecords(decode(localStorage.getItem(KEY)));
      setCorrupt(false);
    } catch {
      setCorrupt(true);
      setRecords([]);
    }
  }
  useEffect(() => {
    const init = window.setTimeout(() => {
      const mode = readTabMode();
      if (mode === "handoff") {
        setShared(true);
        setScreen("return");
        return;
      }
      if (mode === "personal") {
        canAccessRecords.current = true;
        load();
      } else {
        setPublicDevice(true);
        setModeError(mode === "unavailable");
      }
      setScreen(mode === "next" || mode === "unavailable" ? "next" : "today");
    }, 0);
    const sync = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) load();
    };
    window.addEventListener("storage", sync);
    return () => {
      clearTimeout(init);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  }, [lang]);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const n = remaining(deadline.current, Date.now());
      setSeconds(n);
      if (n === 0) setRunning(false);
    };
    tick();
    const id = window.setInterval(tick, 200);
    return () => clearInterval(id);
  }, [running]);
  const returnTarget = useRef<{ screen: Screen; id: string; y: number } | null>(null);
  function openPreview(next: "paper" | "invite", id: string) {
    returnTarget.current = { screen, id, y: window.scrollY };
    go(next);
  }
  function backFromPreview() {
    const target = returnTarget.current;
    go(target?.screen ?? source);
    requestAnimationFrame(() => {
      if (target) {
        document.getElementById(target.id)?.focus({ preventScroll: true });
        window.scrollTo({ top: target.y, behavior: "instant" });
      }
    });
  }
  function quickInvite() {
    setSkipped(true);
    setActivity(activities.find((a) => a.id === "parallel")!);
    setSource("today");
    setAfter(null);
    setPairAccepted(false);
    setCompany(null);
    setSaved(false);
    setCompleted(false);
    scroll.current.invite = 0;
    scroll.current.run = 0;
    scroll.current.result = 0;
    openPreview("invite", "quick-invite");
  }
  function go(next: Screen) {
    if (shared && next === "paper") return;
    if (publicDevice && (next === "review" || next === "recommend" || next === "result")) return;
    if (screen === "result" && next !== "result") reset();
    if (next !== "run") setRunning(false);
    if (next === "library" && screen !== "run" && screen !== "result") {
      setSkipped(true);
    }
    scroll.current[screen] = window.scrollY;
    setScreen(next);
    setNotice("");
    requestAnimationFrame(() => {
      main.current?.focus({ preventScroll: true });
      window.scrollTo({ top: scroll.current[next] ?? 0, behavior: "instant" });
    });
  }
  function reset() {
    setCheckin({
      mood: null,
      energy: null,
      sleep: null,
      minutes: 3,
      mode: "solo",
    });
    setSleepInput("");
    setOffset(0);
    setAfter(null);
    setPairAccepted(false);
    setCompany(null);
    setSkipped(false);
  }
  function startClean() {
    reset();
    setShared(false);
    setRunning(false);
    setActivity(activities[0]);
    setSource("today");
    setFilter("all");
    setStep(0);
    setSeconds(60);
    deadline.current = 0;
    setCompleted(false);
    setSaved(false);
    setPending(null);
    setRecords([]);
    setCorrupt(false);
    setStorageError(false);
    returnTarget.current = null;
    go("today");
    scroll.current = {};
  }
  function enablePublicDevice() {
    canAccessRecords.current = false;
    setPublicDevice(true);
    setModeError(!writePublicMode("active"));
    startClean();
  }
  function nextUser() {
    setModeError(!writePublicMode("active"));
    startClean();
  }
  function leavePublicDevice() {
    exitDialog.current?.close();
    if (!writePublicMode("personal")) {
      setModeError(true);
      setNotice(t("無法關閉公用裝置模式，本頁會繼續使用公用模式。", "Could not turn off public device mode. This page will stay in public mode."));
      return;
    }
    setModeError(false);
    setPublicDevice(false);
    startClean();
    canAccessRecords.current = true;
    load();
  }
  function openLibrary(f = "all") {
    setFilter(f);
    setSkipped(true);
    go("library");
  }
  function select(a: Activity) {
    returnTarget.current = null;
    setSource(screen === "recommend" ? "today" : screen);
    setActivity(a);
    setAfter(null);
    setPairAccepted(false);
    setCompany(null);
    setSaved(false);
    setCompleted(false);
    scroll.current.run = 0;
    scroll.current.result = 0;
    scroll.current.invite = 0;
    if (a.pair) go("invite");
    else start(a);
  }
  function start(a = activity) {
    setStep(0);
    setSeconds(a.minutes * 60);
    deadline.current = Date.now() + a.minutes * 60000;
    setRunning(true);
    go("run");
  }
  function handoff() {
    if (publicDevice) {
      setModeError(!writePublicMode("next"));
    } else if (!writeHandoff(true)) {
      setNotice(
        t(
          "無法建立交接，請先使用獨自活動。",
          "Handoff is unavailable. Please choose a solo activity.",
        ),
      );
      return;
    }
    canAccessRecords.current = false;
    setShared(true);
    go("handoff");
  }
  function finish(done: boolean) {
    setRunning(false);
    if (publicDevice) {
      setModeError(!writePublicMode("next"));
      go("next");
      return;
    }
    setCompleted(done);
    go(shared ? "return" : "result");
  }
  function releaseHandoff() {
    if (!writeHandoff(false)) {
      setNotice(t("無法結束交還，請稍後再試。", "Could not end the handoff. Please try again."));
      return false;
    }
    setShared(false);
    canAccessRecords.current = true;
    load();
    return true;
  }
  function reclaim() {
    if (releaseHandoff()) go(activity.pair ? "result" : "today");
  }
  function chooseSoloAfterDecline() {
    if (!publicDevice && !releaseHandoff()) return;
    setCheckin({ ...checkin, mode: "solo" });
    setActivity(activities[0]);
    start(activities[0]);
  }
  const canAnswerCompany = screen === "result" && !shared && !publicDevice &&
    pairAccepted && activity.pair && completed;
  function save() {
    if (!canAccessRecords.current) return;
    if (corrupt) {
      setNotice(
        t(
          "既有資料無法讀取，請先到隱私設定清除損毀資料，再儲存。",
          "Existing data cannot be read. Clear damaged data in privacy settings before saving.",
        ),
      );
      return;
    }
    const entry: Entry = {
      id: crypto.randomUUID(),
      at: new Date().toISOString(),
      activity: activity.id,
      pair: activity.pair,
      before: skipped ? null : checkin.mood,
      after,
      energy: skipped ? null : checkin.energy,
      sleep: skipped ? null : checkin.sleep,
      completed,
      ...(canAnswerCompany && company !== null ? { company } : {}),
    };
    let next: Entry[] = [];
    let ok = false;
    try {
      const latest = decode(localStorage.getItem(KEY));
      next = [entry, ...latest].slice(0, 1000);
      ok = persist(localStorage, next);
    } catch {
      setNotice(
        t(
          "無法讀取最新資料，未覆寫。請到隱私設定檢查。",
          "Could not read the latest data. Nothing was overwritten. Check privacy settings.",
        ),
      );
      setCorrupt(true);
      return;
    }
    if (ok) {
      setStorageError(false);
      setRecords(next);
      setSaved(true);
      setNotice(t("只儲存在這個瀏覽器。", "Saved only in this browser."));
    } else {
      setStorageError(true);
      setNotice(
        t(
          "儲存失敗，這次仍只在記憶體。你可以稍後重試。",
          "Could not save. This break remains in memory only. You can retry.",
        ),
      );
    }
  }
  function confirmDelete() {
    if (!canAccessRecords.current) return;
    let ok = false;
    try {
      if (pending === "clear") {
        localStorage.removeItem(KEY);
        ok = localStorage.getItem(KEY) === null;
      } else {
        ok = persist(
          localStorage,
          decode(localStorage.getItem(KEY)).filter((e) => e.id !== pending),
        );
      }
    } catch {}
    if (ok) {
      load();
      setCorrupt(false);
      setStorageError(false);
      setNotice(t("已從這個瀏覽器刪除。", "Deleted from this browser."));
    } else {
      setNotice(
        t(
          "刪除失敗，請重試或使用瀏覽器清除網站資料。",
          "Deletion failed. Retry or clear site data in your browser.",
        ),
      );
    }
    setPending(null);
    dialog.current?.close();
  }
  function askDelete(id: string) {
    if (!canAccessRecords.current) return;
    setPending(id);
    dialog.current?.showModal();
  }
  const privateHidden = shared || screen === "next";
  const previousCompany = screen === "recommend" && !privateHidden && !publicDevice
    ? recentCompanyActivity(records)
    : undefined;
  const rec = recommend(checkin, offset, previousCompany);
  const recommendedFromFeedback = offset === 0 && rec.pair && rec.id === previousCompany;
  const days = lastSeven(records);
  const summary = stats(records);
  const sleepValid =
    sleepInput === "" ||
    (Number.isFinite(Number(sleepInput)) &&
      Number(sleepInput) >= 0 &&
      Number(sleepInput) <= 24);
  return (
    <>
      <a className="skip" href="#main">
        {t("跳到主要內容", "Skip to content")}
      </a>
      {!privateHidden && screen !== "loading" && (
        <header>
          <button
            className="brand"
            onClick={() => go("today")}
            aria-label={t("PausePair 一起歇，首頁", "PausePair, home")}
          >
            <img src="/art/mark.svg" width="46" height="46" alt="" />
            <span>
              PausePair{lang === "zh" && <small>一起歇</small>}
            </span>
          </button>
          <nav aria-label={t("主要導覽", "Main navigation")}>
            {(["today", "library", ...(publicDevice ? [] : ["review"])] as Screen[]).map((s, i) => (
              <button
                key={s}
                aria-current={screen === s ? "page" : undefined}
                onClick={() => go(s)}
              >
                {
                  [
                    t("今天", "Today"),
                    t("活動", "Activities"),
                    t("回顧", "My moments"),
                  ][i]
                }
              </button>
            ))}
          </nav>
          <div className="header-tools">
            <button
              className="language"
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              aria-label={t(
                "EN 切換為英文",
                "繁中 Switch to Traditional Chinese",
              )}
            >
              {lang === "zh" ? "EN" : "繁中"}
            </button>
            <button
              className="icon-button"
              onClick={() => go("settings")}
              aria-label={t("本機隱私設定", "Local privacy settings")}
            >
              <Settings size={20} />
            </button>
          </div>
        </header>
      )}
      <main
        id="main"
        ref={main}
        tabIndex={-1}
        className={screen === "paper" ? "paper-main" : privateHidden ? "shared-main" : ""}
      >
        {screen === "loading" && (
          <p className="loading">
            PausePair · {t("留一點空白給自己", "A little space for you")}
          </p>
        )}
        {modeError && (
          <p className="error" role="status">
            {t(
              "瀏覽器無法確認這個分頁的公用模式設定。公用模式在本頁仍有效，重新整理後請先查看模式。",
              "The browser could not verify this tab’s public mode setting. Public mode is active on this page. Check the mode before continuing after a refresh.",
            )}
          </p>
        )}
        {screen === "today" && (
          <>
            <div className="device-strip">
              <ShieldCheck size={18} />
              <div className="device-strip-copy">
                <span>{publicDevice
                  ? t("公用裝置模式已開啟", "Public device mode is on")
                  : t("正在使用學校或共用裝置？", "Using a school or shared device?")}</span>
                <button className="text-button" onClick={() => go("settings")}>
                  {publicDevice ? t("模式設定", "Mode settings") : t("公用裝置模式", "Public device mode")}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="eyebrow">
              <span className="tiny-sun">
                <Sun size={16} />
              </span>
              {t("課間的小小留白", "A LITTLE ROOM BETWEEN CLASSES")}
              <span className="eyebrow-right">
                {t(
                  "不必解釋，照你的步調就好",
                  "No explanations. Just your own pace.",
                )}
              </span>
            </div>
            <section className="hero">
              <div className="hero-copy">
                <span className="pill">
                  {t(
                    "下課了，先歇一會",
                    "Between classes? Settle in for a moment",
                  )}
                </span>
                <h1>
                  {t("今天，想怎麼", "How would you like")}
                  <br />
                  {t("歇一下？", "to pause today?")}
                  <span className="title-spark">✳</span>
                </h1>
                <p>
                  {t(
                    "不用急著變好。留一點時間，陪陪現在的自己。",
                    "No need to feel better right away. Make a little time for yourself, just as you are.",
                  )}
                </p>
                {!publicDevice && (
                  <>
                    <p className="field-title">
                      {t(
                        "此刻的你，比較像哪朵雲？",
                        "Which little cloud feels like you?",
                      )}
                      <span>{t("選填", "optional")}</span>
                    </p>
                    <Mood
                      lang={lang}
                      value={checkin.mood}
                      onChange={(mood) => {
                        setSkipped(false);
                        setCheckin({ ...checkin, mood });
                      }}
                    />
                  </>
                )}
                <div className="hero-actions">
                  <button
                    className="primary"
                    onClick={() => {
                      if (publicDevice) openLibrary();
                      else {
                        setSkipped(false);
                        go("recommend");
                      }
                    }}
                  >
                    {publicDevice ? t("選一個活動", "Choose an activity") : t("找到我的小休息", "Find my little break")}
                    <ArrowRight size={18} />
                  </button>
                  <button id="quick-invite" className="text-button" onClick={quickInvite}>
                    <Users size={18} />
                    {t("邀同學歇 1 分鐘", "Invite a classmate · 1 min")}
                  </button>
                </div>
                <p className="invite-hint">{t("邀同學安靜坐一分鐘，不必說明心情。", "Sit quietly with a classmate for a minute. No feelings to explain.")}</p>
                <button id="paper-today" className="text-button paper-link" onClick={() => openPreview("paper", "paper-today")}>
                  <Printer size={17} />{t("紙本卡與開放桌牌", "Paper cards & open table signs")}
                </button>
              </div>
              <div className="hero-art">
                <img
                  src="/art/pair.svg"
                  width="800"
                  height="500"
                  alt={t(
                    "白色和杏黃色小雲朵，在紫藍丘陵一起休息",
                    "A white cloud and an apricot cloud resting on violet hills",
                  )}
                />
              </div>
            </section>
            {!publicDevice && <div className="privacy-strip">
              <ShieldCheck size={16} />
              {t(
                "這裡的感受只屬於你。預設不保存，想留下時再選擇。",
                "Your feelings belong to you. Nothing is saved unless you choose.",
              )}
              <button onClick={() => go("settings")}>
                {t("了解隱私", "Privacy")}
                <ArrowRight size={14} />
              </button>
            </div>}
            <section className="quick-section">
              <div className="section-heading">
                <div>
                  <span className="overline">A PAUSE, YOUR WAY</span>
                  <h2>
                    {t("留一點空白，從這裡開始", "A little space starts here")}
                  </h2>
                </div>
                <button className="text-button" onClick={() => openLibrary()}>
                  {t("所有活動", "All activities")}
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="quick-grid">
                {[
                  [
                    "solo",
                    "solo",
                    "一個人，慢慢來",
                    "A moment of your own",
                    "不用說話，讓自己鬆一點。",
                    "No words. A little room to unwind.",
                  ],
                  [
                    "pair",
                    "together",
                    "找個人，一起歇",
                    "A little company",
                    "一句邀請，不必交代原因。",
                    "A simple invitation. No explanation.",
                  ],
                  [
                    "quiet",
                    "dusk",
                    "安安靜靜，也很好",
                    "Quiet is good, too",
                    "把聲音關小，把空間留給你。",
                    "Turn down the noise. Make room for you.",
                  ],
                ].map((q, i) => (
                  <button
                    className="quick-card"
                    key={q[0]}
                    onClick={() => openLibrary(q[0])}
                  >
                    <img
                      src={"/art/" + q[1] + ".svg"}
                      width="320"
                      height="240"
                      alt=""
                    />
                    <span className="quick-index">0{i + 1}</span>
                    <h3>{lang === "zh" ? q[2] : q[3]}</h3>
                    <p>{lang === "zh" ? q[4] : q[5]}</p>
                    <span className="circle-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </button>
                ))}
              </div>
            </section>
            <aside className="gentle-note">
              <Sparkles size={22} />
              <p>
                {t(
                  "休息不必有成果。願意停一下，就已經很好。",
                  "A break does not need an achievement. Pausing is enough.",
                )}
              </p>
              <span>take your time.</span>
            </aside>
          </>
        )}
        {screen === "recommend" && !privateHidden && !publicDevice && (
          <section className="panel">
            <button className="text-button" onClick={() => go("today")}>
              <ArrowLeft size={16} />
              {t("回到今天", "Back to today")}
            </button>
            <div className="section-heading">
              <div>
                <span className="overline">A LITTLE CHECK-IN</span>
                <h1>{t("先聽聽現在的自己", "Check in with yourself")}</h1>
                <p>
                  {t(
                    "都可以跳過。這些感受不會自動保存。",
                    "Every question is optional. Nothing is saved automatically.",
                  )}
                </p>
              </div>
            </div>
            <div className="check-grid">
              <div className="check-fields">
                <label className="field-title">
                  {t("現在的心情", "Your mood")}
                </label>
                <Mood
                  lang={lang}
                  value={checkin.mood}
                  onChange={(mood) => setCheckin({ ...checkin, mood })}
                />
                <fieldset>
                  <legend>
                    {t(
                      "精力還剩多少？（選填）",
                      "How is your energy? (optional)",
                    )}
                  </legend>
                  <div className="segments">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        aria-pressed={checkin.energy === n}
                        onClick={() =>
                          setCheckin({
                            ...checkin,
                            energy: checkin.energy === n ? null : n,
                          })
                        }
                      >
                        {n}
                        {n === 1
                          ? t(" 低", " Low")
                          : n === 5
                            ? t(" 充足", " High")
                            : ""}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="field-title" htmlFor="sleep">
                  {t(
                    "昨晚睡了幾小時？（選填）",
                    "Hours of sleep last night (optional)",
                  )}
                </label>
                <div className="input-row">
                  <input
                    id="sleep"
                    type="number"
                    min="0"
                    max="24"
                    step="0.5"
                    value={sleepInput}
                    onChange={(e) => {
                      setSleepInput(e.target.value);
                      const v = Number(e.target.value);
                      setCheckin({
                        ...checkin,
                        sleep:
                          e.target.value !== "" && v >= 0 && v <= 24 ? v : null,
                      });
                    }}
                    aria-invalid={!sleepValid}
                  />
                  <button
                    onClick={() => {
                      setSleepInput("");
                      setCheckin({ ...checkin, sleep: null });
                    }}
                  >
                    {t("清除", "Clear")}
                  </button>
                </div>
                {!sleepValid && (
                  <p role="alert">
                    {t(
                      "請填入 0–24 小時，或清空跳過。",
                      "Enter 0–24 hours or clear to skip.",
                    )}
                  </p>
                )}
                <fieldset>
                  <legend>{t("有多少時間？", "How much time?")}</legend>
                  <div className="segments">
                    {[1, 2, 3, 5].map((n) => (
                      <button
                        key={n}
                        aria-pressed={checkin.minutes === n}
                        onClick={() => {
                          setOffset(0);
                          setCheckin({ ...checkin, minutes: n });
                        }}
                      >
                        {n} {t("分鐘", "min")}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>
                    {t("想怎麼休息？", "How would you like to pause?")}
                  </legend>
                  <div className="segments">
                    {(["solo", "pair"] as const).map((m) => (
                      <button
                        key={m}
                        aria-pressed={checkin.mode === m}
                        onClick={() => {
                          setOffset(0);
                          setCheckin({ ...checkin, mode: m });
                        }}
                      >
                        {m === "solo"
                          ? t("獨自", "On my own")
                          : t("一起", "Together")}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
              <div className="recommend-card">
                <img
                  src={"/art/" + rec.art + ".svg"}
                  width="320"
                  height="240"
                  alt=""
                />
                <span className="overline">
                  {t("給此刻的你", "FOR THIS MOMENT")}
                </span>
                <h2>{text(rec.title, lang)}</h2>
                <span className="pill">
                  <Clock size={14} />
                  {rec.minutes} {t("分鐘", "min")}
                </span>
                <p>{text(rec.subtitle, lang)}</p>
                <p className="reason">
                  {recommendedFromFeedback ? t(
                    "這個活動符合你現在選的時間。你的近期紀錄裡，做這個活動時曾感到有人陪。你也可以換一個。",
                    "This break fits the time you chose. In a recent saved answer, you felt someone was there with you during it. You can try a different break.",
                  ) : t(
                    `依你選的${checkin.mode === "pair" ? "雙人" : "獨自"}方式與 ${checkin.minutes} 分鐘時間安排；${checkin.mood !== null && checkin.mood <= 2 ? "心情較低，先試試觀察身邊的小事。" : checkin.energy !== null && checkin.energy <= 2 ? "精力較低，給你少一點動作的選擇。" : checkin.energy !== null && checkin.energy >= 4 ? "精力充足，試試輕伸展或一起觀察。" : "留一段剛好放得進課間的空白。"}`,
                    `Fits your ${checkin.minutes}-minute window and ${checkin.mode === "pair" ? "shared" : "solo"} preference. ${checkin.mood !== null && checkin.mood <= 2 ? "A low mood can be a cue to try noticing your surroundings." : checkin.energy !== null && checkin.energy <= 2 ? "Lower energy: try a pause with less movement." : checkin.energy !== null && checkin.energy >= 4 ? "More energy: try gentle movement or shared noticing." : "A small pause that fits between classes."}`,
                  )}
                </p>
                <button
                  className="primary"
                  disabled={!sleepValid}
                  onClick={() => select(rec)}
                >
                  {t("就從這個開始", "Start this break")}
                  <ArrowRight size={18} />
                </button>
                <button
                  className="text-button"
                  disabled={
                    activities.filter(
                      (a) =>
                        a.pair === (checkin.mode === "pair") &&
                        a.minutes <= checkin.minutes,
                    ).length < 2
                  }
                  onClick={() => setOffset(offset + 1)}
                >
                  {t("換一個看看", "Try another idea")}
                </button>
              </div>
            </div>
            <button className="text-button" onClick={() => openLibrary()}>
              {t(
                "跳過紀錄，直接進活動庫",
                "Skip check-in and explore activities",
              )}
              <ArrowRight size={16} />
            </button>
            {checkin.mood !== null && checkin.mood <= 2 && (
              <div className="support">
                <h3>
                  {t("你不必一個人撐著", "You do not have to carry this alone")}
                </h3>
                <p>
                  {t(
                    "如果願意，可以找信任的同學、老師或學校輔導室，試著說：「最近有點累，可以陪我坐一下嗎？不用幫我解決。」",
                    "If you want, reach out to a trusted friend, teacher, or school counselor: “Things feel a bit heavy lately. Could you sit with me? You do not need to fix anything.”",
                  )}
                </p>
              </div>
            )}
          </section>
        )}
        {screen === "paper" && !privateHidden && <PaperCards lang={lang} onBack={backFromPreview} />}
        {screen === "library" && (
          <section>
            <div className="page-heading">
              <span className="overline">THE LITTLE BREAK COLLECTION</span>
              <h1>{t("休息，也有自己的樣子", "Find your kind of pause")}</h1>
              <p>
                {t(
                  "一到五分鐘，不用準備好心情。所有活動都可以坐著做。",
                  "One to five minutes. Come as you are. Every activity can be done seated.",
                )}
              </p>
            </div>
            <button id="paper-library" className="text-button paper-link" onClick={() => openPreview("paper", "paper-library")}>
              <Printer size={18} />{t("紙本卡與開放桌牌", "Paper cards & open table signs")}
            </button>
            <div
              className="filters"
              aria-label={t("活動篩選", "Filter activities")}
            >
              {[
                ["all", "全部", "All"],
                ["solo", "一個人", "Solo"],
                ["pair", "兩個人", "Together"],
                ["quiet", "安靜不說話", "Quiet"],
              ].map((f) => (
                <button
                  key={f[0]}
                  aria-pressed={filter === f[0]}
                  onClick={() => setFilter(f[0])}
                >
                  {lang === "zh" ? f[1] : f[2]}
                </button>
              ))}
            </div>
            <Cards
              lang={lang}
              onSelect={select}
              items={activities.filter(
                (a) =>
                  filter === "all" ||
                  (filter === "solo" && !a.pair) ||
                  (filter === "pair" && a.pair) ||
                  (filter === "quiet" && a.quiet),
              )}
            />
          </section>
        )}
        {screen === "invite" && (
          <section className="flow panel">
            <button className="text-button" onClick={() => source === "today" && returnTarget.current?.id === "quick-invite" ? backFromPreview() : go(source)}>
              <ArrowLeft size={16} />
              {t("返回", "Back")}
            </button>
            <img
              className="flow-art"
              src="/art/together.svg"
              width="320"
              height="240"
              alt=""
            />
            <span className="overline">A LITTLE INVITATION</span>
            <h1>
              {t("不用說原因，也能一起歇", "Company, without explaining")}
            </h1>
            <p>
              {publicDevice
                ? t("亮出卡片，讓同學自己決定是否加入。", "Show the card and let your classmate decide whether to join.")
                : t(
                    "這張邀請不含你的感受、睡眠或紀錄。手動複製給對方，或直接亮出卡片。",
                    "This invitation includes no feelings, sleep, or history. Copy it yourself, or show the card.",
                  )}
            </p>
            <blockquote>{invitation(activity, lang)}</blockquote>
            <div className="actions">
              {!publicDevice && <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      invitation(activity, lang),
                    );
                    setNotice(
                      t(
                        "已複製，是否傳送由你決定。",
                        "Copied. You decide whether to send it.",
                      ),
                    );
                  } catch {
                    setNotice(
                      t(
                        "無法複製，請手動選取上方文字。",
                        "Could not copy. Select the text above manually.",
                      ),
                    );
                  }
                }}
              >
                <Copy size={17} />
                {t("複製邀請", "Copy invitation")}
              </button>}
              <button className="primary" onClick={handoff}>
                {t("亮出卡片／交給對方", "Show card / hand over")}
                <ArrowRight size={18} />
              </button>
            </div>
            {!publicDevice && <p className="fine">
              {t(
                "下一頁會隱藏所有私人內容，再把手機交給對方。",
                "The next screen hides all private content. Then hand over the phone.",
              )}
            </p>}
          </section>
        )}
        {screen === "handoff" && (
          <section className="flow shared">
            <img
              className="flow-art"
              src="/art/together.svg"
              width="320"
              height="240"
              alt=""
            />
            <span className="overline">YOU ARE WELCOME HERE</span>
            <h1>{t("一起歇一下，好嗎？", "A little break together?")}</h1>
            <blockquote>{invitation(activity, lang)}</blockquote>
            <p>
              {t(
                "你可以婉拒，也能隨時停下，不必說明原因。",
                "You can say no, or stop at any time. No explanation needed.",
              )}
            </p>
            <div className="actions">
              <button className="primary" onClick={() => {
                setPairAccepted(true);
                start();
              }}>
                {t("好，一起開始", "Yes, let’s pause")}
                <ArrowRight size={16} />
              </button>
              <button onClick={() => go("declined")}>
                {t("這次先不用", "I’ll pass this time")}
              </button>
            </div>
          </section>
        )}
        {screen === "declined" && (
          <section className="flow shared">
            <img
              className="flow-art"
              src="/art/solo.svg"
              width="320"
              height="240"
              alt=""
            />
            <h1>
              {t("沒關係，謝謝你告訴我", "That’s okay. Thanks for saying so.")}
            </h1>
            <p>
              {publicDevice
                ? t("可以留在這裡獨自休息，或結束後把裝置讓給下一位。", "You can stay for a solo break or leave the device ready for the next person.")
                : t("先把手機交還本人。接著可以選一個人的休息。", "Please hand the phone back. A solo break is available next.")}
            </p>
            <div className="actions">
              <button className="primary" onClick={chooseSoloAfterDecline}>
                {publicDevice
                  ? t("改為獨自休息", "Take a solo break")
                  : t("我是本人，改為獨自休息", "I’m the owner. Start a solo break")}
              </button>
              {publicDevice ? (
                <button onClick={() => finish(false)}>{t("結束並交還", "Finish and hand back")}</button>
              ) : (
                <button onClick={() => {
                  if (releaseHandoff()) go(source);
                }}>{t("我是本人，返回", "I’m the owner. Go back")}</button>
              )}
            </div>
          </section>
        )}
        {screen === "run" && (
          <section className="flow run">
            <div className="run-top">
              <span className="pill">
                {activity.pair ? <Users size={15} /> : <Sun size={15} />}{" "}
                {activity.pair
                  ? t("一起歇", "Together")
                  : t("自己的時間", "Your own time")}
              </span>
              <button className="text-button" onClick={() => finish(false)}>
                <X size={16} />
                {t("退出活動", "Exit break")}
              </button>
            </div>
            <h1>{text(activity.title, lang)}</h1>
            <p>
              {t(
                "照舒服的方式做，任何一步都可以跳過。",
                "Stay comfortable. You can skip any step.",
              )}
            </p>
            <div
              className="timer"
              role="timer"
              aria-label={t("剩餘時間", "Time remaining")}
            >
              {Math.floor(seconds / 60)}
              <span>:</span>
              {String(seconds % 60).padStart(2, "0")}
            </div>
            <button
              className="pause-button"
              disabled={seconds === 0}
              onClick={() => {
                if (!running) deadline.current = Date.now() + seconds * 1000;
                setRunning(!running);
              }}
            >
              {running ? <Pause size={18} /> : <Play size={18} />}{" "}
              {running ? t("暫停一下", "Pause") : t("繼續", "Resume")}
            </button>
            <div className="step-card">
              <span className="overline">
                {t("小步驟", "STEP")} {step + 1} / {activity.steps.length}
              </span>
              <p className="step-copy" key={step} aria-live="polite">
                {text(activity.steps[step], lang)}
              </p>
              <div className="step-nav">
                <button disabled={step === 0} onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16} />
                  {t("上一步", "Previous")}
                </button>
                <button
                  disabled={step === activity.steps.length - 1}
                  onClick={() => setStep(step + 1)}
                >
                  {t("下一步", "Next")}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <p className="fine" aria-live="polite">
              {seconds === 0
                ? publicDevice
                  ? t("時間到了。準備好就可以結束。", "Time is up. Finish when you are ready.")
                  : t(
                    "時間到了。沒有自動記完成，由你決定何時結束。",
                    "Time is up. Nothing is marked complete automatically. Finish when you are ready.",
                  )
                : t(
                    "倒數只是陪伴，不用等完。",
                    "The timer is just company. You do not need to wait.",
                  )}
            </p>
            <div className="actions">
              <button className="primary" onClick={() => finish(true)}>
                <Check size={17} />
                {t("我休息好了", "Finish my break")}
              </button>
              <button onClick={() => finish(false)}>
                {t("先停在這裡", "Stop for now")}
              </button>
            </div>
          </section>
        )}
        {screen === "return" && (
          <section className="flow shared">
            <ShieldCheck size={44} />
            <h1>{t("先把手機，交還給你", "Back to the phone’s owner")}</h1>
            <p>
              {t(
                "下一頁是本人的私人空間。同行者請先交還手機，再由本人確認。重新整理後也會停在這裡。",
                "The next screen is private. Please return the phone and let its owner confirm. Refreshing also keeps this screen private.",
              )}
            </p>
            <button className="primary" onClick={reclaim}>
              {t("我是本人，回到私人空間", "I’m the owner. Return to my space")}
              <ArrowRight size={17} />
            </button>
          </section>
        )}
        {screen === "next" && (
          <section className="flow shared">
            <ShieldCheck size={44} />
            <h1>{t("把裝置留給下一位", "Ready for the next person")}</h1>
            <p>{t("按「下一位」重新開始。公用裝置模式會保持開啟。", "Choose Next person for a fresh start. Public device mode will stay on.")}</p>
            <button className="primary" onClick={nextUser}>
              {t("下一位", "Next person")} <ArrowRight size={17} />
            </button>
          </section>
        )}
        {screen === "result" && !privateHidden && !publicDevice && (
          <section className="flow panel">
            <img
              className="flow-art"
              src={"/art/" + activity.art + ".svg"}
              width="320"
              height="240"
              alt=""
            />
            <span className="overline">BACK TO YOUR OWN SPACE</span>
            <h1>
              {completed
                ? t(
                    "這一小段，留給自己了",
                    "You made a little room for yourself",
                  )
                : t("停在這裡，也很好", "Stopping here is okay, too")}
            </h1>
            <p>
              {text(activity.title, lang)} ·{" "}
              {completed
                ? t("已由你確認完成", "Finished, confirmed by you")
                : t(
                    "提早停止，未計為完成",
                    "Stopped early, not counted as complete",
                  )}
            </p>
            <h2>{t("現在感覺如何？", "How do you feel now?")}</h2>
            <p className="fine">
              {t(
                "選填，不必變得更好。",
                "Optional. You do not need to feel better.",
              )}
            </p>
            <Mood
              disabled={saved}
              lang={lang}
              value={after}
              onChange={setAfter}
            />
            {canAnswerCompany && (
              <fieldset className="company-feedback" disabled={saved} aria-describedby="company-hint">
                <legend>
                  {t(
                    "剛才一起做活動時，你有感到有人陪你嗎？",
                    "During that break together, did you feel someone was there with you?",
                  )}
                </legend>
                <p className="fine" id="company-hint">
                  {t(
                    "可略過。按下方的保存按鈕，才會把回答留在這個瀏覽器。",
                    "Optional. Your answer stays in this browser only if you choose to save below.",
                  )}
                </p>
                <div className="company-options">
                  {companyOptions.map((answer) => (
                    <label key={answer}>
                      <input
                        type="radio"
                        name="company"
                        checked={company === answer}
                        onChange={() => setCompany(answer)}
                      />
                      {text(companyAnswers[answer], lang)}
                    </label>
                  ))}
                </div>
                <button className="text-button company-clear" onClick={() => setCompany(null)}>
                  {t("清除回答", "Clear answer")}
                </button>
              </fieldset>
            )}
            <div className="actions">
              <button className="primary" disabled={saved} onClick={save}>
                {saved ? <Check size={17} /> : <BookOpen size={17} />}{" "}
                {saved
                  ? t("已留在本機", "Saved locally")
                  : t("將這次休息留在本機", "Save this break locally")}
              </button>
              <button
                onClick={() => {
                  reset();
                  go(source === "library" ? "library" : "today");
                }}
              >
                {saved
                  ? t("返回", "Return")
                  : t("不保存，返回", "Return without saving")}
              </button>
            </div>
            <p className="fine">
              {t(
                "共用裝置上的其他人可能看得到已存紀錄。沒有選擇保存的內容會在重新整理後消失。",
                "Others using this browser may see saved records. Unsaved content disappears on refresh.",
              )}
            </p>
            {((after !== null && after <= 2) ||
              (!skipped && checkin.mood !== null && checkin.mood <= 2)) && (
              <div className="support">
                <p>
                  {t(
                    "若想找人陪，可以跟信任的人或學校輔導室說：「我最近有點累，可以陪我一下嗎？」不用一次說完。",
                    "If you want company, tell someone you trust or a school counselor: “I’ve been feeling worn out. Could you stay with me a little?” You do not have to explain everything.",
                  )}
                </p>
              </div>
            )}
          </section>
        )}
        {screen === "review" && !privateHidden && !publicDevice && (
          <section>
            <div className="page-heading">
              <span className="overline">LITTLE MOMENTS, YOURS TO KEEP</span>
              <h1>{t("回頭看看自己的步調", "A look at your own rhythm")}</h1>
              <p>
                {t(
                  "只有你選擇留在本機的紀錄。數字描述你的填答，不代表健康判斷。",
                  "Only moments you chose to save locally. These numbers describe your answers, not your health.",
                )}
              </p>
            </div>
            {records.length === 0 ? (
              <div className="empty">
                <img src="/art/dusk.svg" width="240" height="180" alt="" />
                <h2>{t("這裡還留著空白", "A little blank space for now")}</h2>
                <p>
                  {t(
                    "休息後，你可以選擇留下紀錄，也可以不留。",
                    "After a break, you can save a moment or let it pass.",
                  )}
                </p>
                <button className="primary" onClick={() => openLibrary()}>
                  {t("找個小休息", "Find a little break")}
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="stats">
                  <div>
                    <small>
                      {t("近七日完成休息", "Finished breaks · last 7 days")}
                    </small>
                    <strong>{summary.count}</strong>
                  </div>
                  <div>
                    <small>
                      {t("一起完成次數", "Finished together · last 7 days")}
                    </small>
                    <strong>{summary.pairs}</strong>
                  </div>
                  <div>
                    <small>{t("前後感受平均差", "Average mood change")}</small>
                    <strong>
                      {summary.change === null
                        ? "—"
                        : (summary.change > 0 ? "+" : "") +
                          summary.change.toFixed(1)}
                    </strong>
                    <small>
                      {summary.changeCount}{" "}
                      {t(
                        "筆有前後填答（1–5 階）",
                        "paired answers (1–5 scale)",
                      )}
                    </small>
                  </div>
                </div>
                <div className="company-summary">
                  <h2>{t("近七日 · 雙人活動的陪伴感", "Last 7 days · feeling accompanied")}</h2>
                  <p>
                    {summary.company.answered > 0 ? t(
                      `${summary.company.answered} 筆有回答的雙人活動中，${summary.company.yes} 次感到有人陪。`,
                      `Felt accompanied in ${summary.company.yes} of ${summary.company.answered} answered shared breaks.`,
                    ) : t("還沒有陪伴感回答。", "No answers about companionship yet.")}
                    {" "}
                    {t(
                      `${summary.company.unanswered} 次已存的雙人活動未回答。`,
                      `Saved shared breaks without an answer · ${summary.company.unanswered}`,
                    )}
                  </p>
                </div>
                <div className="chart-panel">
                  <h2>
                    {t("近七日 · 心情與睡眠", "Last 7 days · mood & sleep")}
                  </h2>
                  <p className="fine">
                    {t(
                      "心情 1–5 階 · 睡眠小時；同日取平均，沒有填答就留白。",
                      "Mood 1–5 · sleep in hours. Daily averages; missing answers stay blank.",
                    )}
                  </p>
                  <div className="chart">
                    {days.map((d) => (
                      <div className="chart-day" key={d.day.toISOString()}>
                        <div className="bar-space">
                          <span
                            className="bar mood-bar"
                            style={{
                              height:
                                d.mood === null ? 0 : (d.mood / 5) * 100 + "%",
                            }}
                          />
                          <span
                            className="bar sleep-bar"
                            style={{
                              height:
                                d.sleep === null
                                  ? 0
                                  : (d.sleep / 24) * 100 + "%",
                            }}
                          />
                        </div>
                        <strong>
                          {d.day.getMonth() + 1}/{d.day.getDate()}
                        </strong>
                        <small>
                          {d.mood?.toFixed(1) ?? "—"} /{" "}
                          {d.sleep?.toFixed(1) ?? "—"}
                        </small>
                      </div>
                    ))}
                  </div>
                  <p className="legend">
                    <span>● {t("心情", "Mood")} (5)</span>
                    <span>● {t("睡眠", "Sleep")} (24h)</span>
                  </p>
                  <table>
                    <caption>{t("圖表數據", "Chart values")}</caption>
                    <thead>
                      <tr>
                        <th>{t("日期", "Date")}</th>
                        <th>{t("平均心情", "Avg mood")}</th>
                        <th>{t("平均睡眠／小時", "Avg sleep / h")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {days.map((d) => (
                        <tr key={d.day.toISOString()}>
                          <td>
                            {d.day.toLocaleDateString(
                              lang === "zh" ? "zh-TW" : "en-US",
                            )}
                          </td>
                          <td>{d.mood?.toFixed(1) ?? "—"}</td>
                          <td>{d.sleep?.toFixed(1) ?? "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="section-heading">
                  <h2>{t("留存的小片刻", "Saved little moments")}</h2>
                  <button onClick={() => askDelete("clear")}>
                    <Trash2 size={16} />
                    {t("清除全部", "Delete all")}
                  </button>
                </div>
                <div className="record-list">
                  {records.map((e) => (
                    <article key={e.id}>
                      <div>
                        <small>
                          {new Date(e.at).toLocaleString(
                            lang === "zh" ? "zh-TW" : "en-US",
                          )}
                        </small>
                        <h3>
                          {text(
                            activities.find((a) => a.id === e.activity)!.title,
                            lang,
                          )}
                        </h3>
                        <p>
                          {e.completed
                            ? t("完成", "Finished")
                            : t("提早停止", "Stopped early")}{" "}
                          · {t("心情", "Mood")} {e.before ?? "—"} →{" "}
                          {e.after ?? "—"} · {t("睡眠", "Sleep")}{" "}
                          {e.sleep ?? "—"} h
                          {e.pair && e.completed && <>
                            {" · "}{t("陪伴感", "Felt accompanied")}{" "}
                            {e.company === undefined
                              ? t("未回答", "No answer")
                              : text(companyAnswers[e.company], lang)}
                          </>}
                        </p>
                      </div>
                      <button
                        className="icon-button"
                        aria-label={t("刪除這筆紀錄", "Delete this record")}
                        onClick={() => askDelete(e.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </article>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
        {screen === "settings" && (
          <section className="panel settings">
            <span className="overline">YOUR SPACE, YOUR CHOICE</span>
            <h1>{t("本機隱私設定", "Your local privacy")}</h1>
            <section className="device-settings" aria-labelledby="device-mode-title">
              <h2 id="device-mode-title">{t("公用裝置模式", "Public device mode")}</h2>
              <p>
                {t(
                  "適合學校或共用裝置。這個分頁只提供活動、邀請與紙卡，開啟時會清除這一頁尚未保存的填答，已存資料仍留在瀏覽器。",
                  "For school or shared devices. This tab offers activities, invitations, and paper cards. Turning it on clears unsaved answers on this page. Saved data stays in the browser.",
                )}
              </p>
              <p>
                {t(
                  "這個模式沒有密碼保護。關閉後，既有紀錄可能重新顯示。共用裝置建議使用獨立的瀏覽器設定檔。",
                  "This mode has no password protection. Existing records may be visible when it is turned off. On a shared device, use a separate browser profile.",
                )}
              </p>
              {publicDevice ? (
                <div className="actions">
                  <button className="primary" onClick={() => finish(false)}>{t("交給下一位", "Hand back for the next person")}</button>
                  <button onClick={() => exitDialog.current?.showModal()}>{t("關閉公用裝置模式", "Turn off public device mode")}</button>
                </div>
              ) : (
                <button className="primary" onClick={enablePublicDevice}>{t("開啟公用裝置模式", "Turn on public device mode")}</button>
              )}
            </section>
            {!publicDevice && (
              <>
                <ShieldCheck size={44} />
                <h2>
                  {t(
                    "預設不留下，想留才保存",
                    "Unsaved by default. Yours to keep.",
                  )}
                </h2>
                <p>
                  {t(
                    "填答與活動先留在目前分頁的記憶體。只有你在收尾選擇保存，才會寫入這個瀏覽器的 localStorage；最多保留最近 1,000 筆。沒有登入、雲端同步、追蹤、AI 對話或自動傳送。",
                    "Answers and activities stay in this tab’s memory until you choose to save at the end. Saved records use this browser’s localStorage, up to the latest 1,000 entries. There is no login, cloud sync, tracking, AI chat, or automatic sending.",
                  )}
                </p>
                <p>
                  {t(
                    "共用裝置或瀏覽器的其他人可開啟回顧。交接畫面只隱藏內容，並非密碼保護；請只交給信任的人。關閉分頁不會刪除已存紀錄；無痕模式或清除網站資料可能移除它們。",
                    "Others using this browser can open your review. Handoff screens hide content, but are not password protection; share only with people you trust. Closing the tab does not delete saved records. Private browsing or clearing site data may remove them.",
                  )}
                </p>
                <p>
                  {t(
                    "一起歇是自覺與休息工具，不提供醫療建議、診斷、偵測或成效保證。心情和睡眠的變化可以幫你觀察自己，不能推論因果。",
                    "PausePair supports awareness and breaks. It provides no medical advice, diagnosis, detection, or outcome guarantees. Mood and sleep patterns can help you notice your experience; they do not establish cause and effect.",
                  )}
                </p>
                <button onClick={() => askDelete("clear")}>
                  <Trash2 size={16} />
                  {t(
                    "清除這個瀏覽器的所有紀錄",
                    "Delete all records from this browser",
                  )}
                </button>
                <p className="fine">
                  {records.length} {t("筆已存紀錄", "saved records")}
                </p>
              </>
            )}
          </section>
        )}
        {!privateHidden && !publicDevice && (corrupt || storageError) && (
          <div className="error" role="status">
            {corrupt
              ? t(
                  "既有紀錄無法讀取，未覆寫原資料。可到隱私設定清除後重新開始。",
                  "Saved data could not be read and was not overwritten. Clear it in privacy settings to start fresh.",
                )
              : t(
                  "本機儲存暫時不可用，未儲存的活動仍可操作。",
                  "Local saving is unavailable. You can still use activities without saving.",
                )}
            <button onClick={() => go("settings")}>
              {t("隱私設定", "Privacy settings")}
            </button>
          </div>
        )}
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
      </main>
      {!privateHidden && screen !== "loading" && (
        <footer>
          <div>
            <img src="/art/mark.svg" width="28" height="28" alt="" />
            <strong>PausePair</strong>
            <span>
              {t(
                "一起歇 · 不必解釋，也有人陪",
                "A little pause. A little company.",
              )}
            </span>
          </div>
          <small>SDG 3 · {t("健康與福祉", "Good Health and Well-Being")}</small>
        </footer>
      )}
      {publicDevice && screen === "settings" && (
        <dialog ref={exitDialog} role="alertdialog" aria-labelledby="exit-mode-title" aria-describedby="exit-mode-warning">
          <h2 id="exit-mode-title">{t("要關閉公用裝置模式嗎？", "Turn off public device mode?")}</h2>
          <p id="exit-mode-warning">{t("關閉後，這個瀏覽器原有的紀錄可能重新顯示。", "This browser’s existing records may be visible again.")}</p>
          <div className="actions">
            <button autoFocus onClick={() => exitDialog.current?.close()}>{t("保留公用模式", "Keep public mode")}</button>
            <button onClick={leavePublicDevice}>{t("確認關閉", "Confirm turn off")}</button>
          </div>
        </dialog>
      )}
      {!publicDevice && !privateHidden && <dialog
        ref={dialog}
        role="alertdialog"
        aria-labelledby="delete-title"
        onCancel={() => setPending(null)}
      >
        <h2 id="delete-title">{t("確定刪除嗎？", "Delete these moments?")}</h2>
        <p>
          {t(
            "這會永久刪除所選的本機紀錄，無法復原。",
            "This permanently deletes the selected local records. It cannot be undone.",
          )}
        </p>
        <div className="actions">
          <button
            autoFocus
            onClick={() => {
              dialog.current?.close();
              setPending(null);
            }}
          >
            {t("保留紀錄", "Keep records")}
          </button>
          <button className="primary" onClick={confirmDelete}>
            {t("確認刪除", "Confirm deletion")}
          </button>
        </div>
      </dialog>}
    </>
  );
}
