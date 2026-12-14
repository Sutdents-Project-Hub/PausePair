# 學生專案 Profile

## 基本資訊

- Project name：PausePair
- Repository name：`PausePair`
- Project slug：`pausepair`
- Local Docker Compose project：`pausepair`
- Stage：`competition`
- 競賽狀態：已完成 NFTE WSI 2026–2027 報名，入圍及成績資訊未提供。
- Product type：`web`
- Bootstrap mode：`scaffold`
- 目前實作：獨立的 `web/` 已有可操作的靜態網站與紙卡列印功能，初始化模式僅記錄初始結構。
- Deployment：`none`
- Team collaboration：`false`
- Technology policy：未指定時採公司技術基線
- Structure exception：無；使用固定 component root

## 摘要

讓課間難以開口的學生在自己的裝置整理近況，獨自或邀同學一起短暫休息，保留分享的選擇權。

## 元件

- `web`：path=`web`，kind=`web`，framework=`Next.js`，package_manager=`pnpm`，quality=lint, typecheck, test, build，technology_source=`specified`

## 功能領域

- 雙語心情與睡眠紀錄
- 個人或雙人課間活動
- 一分鐘邀請、雙語紙本邀請卡與開放桌牌、公用裝置模式及個人活動回顧
- 完成雙人活動後，交還本人才可自願回答陪伴感，選擇保存後可在本機回顧

## 專案限制

- 個人紀錄由使用者自選保存、僅限本機。無登入、診斷或對外自動傳送。

## 關注事項

- 青少年自述資料的最小化、共享裝置的畫面交接與自願參與。詳見[資料邊界](architecture.md)。

## 假設

- 學生可共用一部裝置，或事先取得紙卡。無預定搭檔時可用開放桌牌，需有合適的校內公共空間和師長在附近，無人加入可獨處。

## 未決定事項

- 若實際在學校推廣，需先驗證學生是否願意使用、當地手機規範與試辦支援方式。目前沒有合作承諾。
