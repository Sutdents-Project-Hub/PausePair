<p align="center">
  <img src="docs/logo.png" width="234" alt="PausePair｜一起歇 · A Moment Together">
</p>

# PausePair｜一起歇

**讓學生在課間找人一起休息，也讓想獨處的同學自在地說不用。**

已完成 NFTE World Series of Innovation 2026–2027（Impact League）報名<br>
MetLife Foundation Good Health and Well-Being Challenge · SDG 3 健康與福祉

[閱讀兩頁專題介紹（PDF）](docs/brief.pdf)

## 「要不要陪我坐一分鐘？不用聊心事。」

有時候，孩子只是想有人坐在旁邊，卻不知道怎麼開口。被邀請的同學也可能正想一個人待著，擔心拒絕會讓朋友難過。一起歇把這兩種心情都放進了邀請方式裡。

1. **想找人陪**　按「邀同學歇 1 分鐘」，亮出邀請卡。可以直接開始，不必先填心情或說明原因。
2. **收到邀請**　同學可以指選接受或婉拒，不必解釋。接受後可以安靜坐一會兒，也能隨時停下來。
3. **想自己休息**　婉拒後把裝置交還，邀請的人仍然可以選一個人做的活動。

如果有三分鐘，兩人還可以輪流指一個顏色，再一起找周圍同色的東西。學校不方便使用手機時，也能印出紙本邀請卡，或在桌上放張開放邀請的桌牌，讓想加入的人自己決定。

> **和孩子聊聊**　如果你今天想自己休息，希望朋友聽到「今天先不用」之後怎麼回應？

## 同學會看見我的心情嗎？

邀請卡只顯示活動資訊。個人模式預設不保存，活動結束後可自行決定是否記下感受，留在目前瀏覽器供七日回顧。交還畫面沒有身分驗證，共用裝置請先開啟公用模式，停用紀錄讀寫與回顧。

一起歇提供日常同儕陪伴活動，不做心理診斷，也無法取代專業諮商。

## 進一步了解

目前提供繁體中文與英文的網站原型，可在電腦本機執行，尚未公開部署。兩頁介紹可直接閱讀，當中的試辦規劃尚未經實地驗證。

[專題研究與試辦設計](docs/competition.md) · [功能與驗證範圍](docs/project-overview.md) · [離線閱讀版（下載 HTML 後開啟）](docs/brief.html)

<details>
<summary>開發與維護說明</summary>

使用 Node.js 24、pnpm 11.16.0 和 Next.js。從專案根目錄執行以下指令，無需設定環境變數或 API 金鑰。

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

啟動後開啟 <http://localhost:4313>。在 `web/` 執行以下檢查，靜態網站會輸出至 `web/out/`。

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

[網站說明](web/README.md) · [系統架構](docs/architecture.md) · [專案設定](docs/project-profile.md) · [協作規則](AGENTS.md)

</details>
