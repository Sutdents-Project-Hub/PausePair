import { useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { paperActivities, tableActivities, text, type Activity, type Lang } from "../lib/core";

function OpenTableCard({ activity, lang }: { activity: Activity; lang: Lang }) {
  const t = (zh: string, en: string) => lang === "zh" ? zh : en;

  return (
    <article className="break-card open-table-card">
      <div className="paper-brand"><img src="/art/mark.svg" width="36" height="36" alt="" /><strong>PausePair · {t("一起歇", "Pause together")}</strong><span>{activity.minutes} {t("分鐘", "min")}</span></div>
      <h2>{t("開放桌牌", "Open table")} · {text(activity.title, lang)}</h2>
      <p>
        <strong>{t("開桌方式", "Set up. ")}</strong>{" "}
        {t("把這張桌牌放在校方允許、有師長在附近的校內公共桌上，留在桌邊。", "Set out this sign at a school-approved public table on campus with a teacher or staff member nearby. Stay at this table.")}
      </p>
      <p>
        <strong>{t("同校同學可自願加入", "Anyone from this school can opt in. ")}</strong>{" "}
        {t("指向「願意一起歇」或點頭，兩人都同意才開始。要婉拒或退出，可以指向「先不用」、搖頭或直接離開，不必說明。", "Point to “I’d like to join” or nod. Start only when both people agree. To pass or stop anytime, point to “I’ll pass,” shake your head, or step away. No explanation needed.")}
      </p>
      <div className="paper-choices"><span>□ {t("願意一起歇", "I’d like to join")}</span><span>□ {t("先不用／我要停", "I’ll pass / I’ll stop")}</span></div>
      <ol>{activity.steps.map((step, i) => <li key={i}>{text(step, lang)}</li>)}</ol>
      <p className="paper-solo">
        <strong>{t("沒人加入也可以自己歇", "No one joins? Take a solo break. ")}</strong>{" "}
        {activity.minutes === 1
          ? t("留在桌邊，安靜看看遠處的三個形狀。", "Stay at the table and quietly notice three shapes in the distance.")
          : t("留在桌邊，自己找藍色、橘色和一個圓形。", "Stay at the table and look for something blue, something orange, and a round shape.")}
        {" "}{t("做完或離桌前，把桌牌收起來。", "Put the sign away when you finish or before you leave the table.")}
      </p>
      <p className="paper-footer">{t("活動在這張桌子進行。時間約略即可。不登記姓名、不交換聯絡方式、不必說出感受。", "Do the activity at this table. Approximate time is fine. No names, contact details, or sharing feelings.")}</p>
    </article>
  );
}

/** Public content only. */

export function PaperCards({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const t = (zh: string, en: string) => lang === "zh" ? zh : en;
  const [showTable, setShowTable] = useState(false);
  return (
    <section className="paper-preview">
      <div className="paper-controls">
        <button className="text-button" onClick={onBack}><ArrowLeft size={18} />{t("回原畫面", "Back to where I was")}</button>
        <h1>{t("紙本課間卡", "Paper break cards")}</h1>
        <div className="filters paper-formats" role="group" aria-label={t("紙本種類", "Paper format")}>
          <button aria-pressed={!showTable} onClick={() => setShowTable(false)}>{t("同學邀請卡", "Classmate invitation")}</button>
          <button aria-pressed={showTable} onClick={() => setShowTable(true)}>{t("開放桌牌", "Open table signs")}</button>
        </div>
        <p>{showTable
          ? t("在校方允許的公共桌擺一張，讓同校同學自願加入。兩張桌牌，1 分鐘、3 分鐘各一張。", "Set one out at a school-approved public table so schoolmates can opt in. Two signs, one for 1 minute and one for 3 minutes.")
          : t("沒帶手機，也能邀同學一起歇。這一頁有四張可各自拿走的卡，1 分鐘、3 分鐘各兩張。", "Invite a classmate to pause without a phone. Four take-away cards: two for 1 minute and two for 3 minutes.")}</p>
        <p>{t("選好語言，列印 A4 直式、100% 比例，關閉瀏覽器頁首頁尾，沿虛線裁開。可黑白列印，或在列印視窗選「存成 PDF」。時間只是參考，不用計時器或掃碼，也不寫下任何感受。", "Choose a language, then print A4 portrait at 100%, with browser headers and footers off. Cut along the dashed lines. Black and white works; choose Save as PDF in the print dialog if preferred. Times are a guide: no timer, scanning, or written feelings needed.")}</p>
        <button className="primary" onClick={() => window.print()}><Printer size={18} />{t("列印／存成 PDF", "Print / Save as PDF")}</button>
      </div>
      <div className={showTable ? "paper-sheet open-table-sheet" : "paper-sheet"} lang={lang === "zh" ? "zh-Hant" : "en"}>
        {showTable ? tableActivities.map((activity) => (
          <OpenTableCard activity={activity} key={activity.id} lang={lang} />
        )) : paperActivities.map((activity, index) => (
          <article className="break-card" key={index}>
            <div className="paper-brand"><img src="/art/mark.svg" width="36" height="36" alt="" /><strong>PausePair · {t("一起歇", "Pause together")}</strong><span>{activity.minutes} {t("分鐘", "min")}</span></div>
            <h2>{text(activity.title, lang)}</h2>
            <p className="paper-invitation">{activity.minutes === 1
              ? t("要不要陪我安靜坐一分鐘？不用說話，也不用說明心情。", "Want to sit quietly with me for a minute? No talking or explaining feelings needed.")
              : t("要不要一起花三分鐘找顏色？用手指就好，不必聊心事。", "Want to spend three minutes spotting colors together? Just point; no personal questions.")}</p>
            <p className="paper-point">{t("可以直接指給對方看：", "Point to your choice:")}</p>
            <div className="paper-choices"><span>□ {t("好，一起歇", "Yes, let’s pause")}</span><span>□ {t("這次先不用", "I’ll pass this time")}</span></div>
            <ol>{activity.steps.map((step, i) => <li key={i}>{text(step, lang)}</li>)}</ol>
            <p className="paper-solo"><strong>{t("對方婉拒時：", "If they pass: ")}</strong>{activity.minutes === 1
              ? t("說聲謝謝，自己找個安全的位置坐下，看看遠處的三個形狀，準備好就回去。", "Thank them. Sit somewhere safe on your own, notice three shapes in the distance, and return when ready.")
              : t("說聲謝謝，自己找藍色、橘色與圓形，找到或沒找到都能結束。", "Thank them. Look for blue, orange, and a round shape on your own. Finish whether you find them or not.")}</p>
            <p className="paper-footer">{t("自願參與，隨時可停。約略時間即可，不用手機或計時器。不必分享、填寫或留下紀錄。", "Always optional; stop anytime. Approximate time is fine. No phone or timer. No sharing, writing, or records.")}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
