# 言霊の旅（ことだまのたび）

> 用正確的日文，擊退吞噬語言的魔物。

一款在瀏覽器中執行的 **16-bit 像素風日文學習 JRPG**。答對日文題目就能攻擊魔物，透過探索、對話與首領戰，循序練習 **JLPT N4～N1** 的詞彙、助詞、動詞活用、語序與敬語。

**▶ 立即遊玩：<https://hinayoumiya-0721.github.io/kotodama-no-tabi/>**

不需要安裝、不用註冊，電腦和手機的瀏覽器都能玩，進度會自動存在瀏覽器裡。

---

## 特色

### ⚔️ 答題即戰鬥
- 948 題 JLPT N4～N1 題庫：單字讀音、助詞填空、動詞活用、句子重組、不自然表達辨析、文法與聽力。
- **固定答題數**：每場戰鬥至少要答對 3 題（精英 4 題、首領 6 題）。裝備再強也不會減少練習量；連擊、速答、FEVER 能讓你打得更快。
- **自適應難度**：連續答對會自動往更高級的題目挑戰，答錯則會降回較簡單的難度。
- 首領戰分為三個階段，題型會隨首領剩餘血量改變。

### 🧭 探索與任務
- 7 個區域：6 個主線區域從「始まりの町」一路到「言霊の聖域」，通關後解鎖外傳區域「星詠みの離宮」。
- **區域劇情**：每個區域都有抵達、首領戰前、討伐後三段劇情對話（共 21 段），日文附假名與中譯，可以跳過，也能在圖鑑的「📖 劇情回顧」重看。
- 每一步都要選路線：**安全小路**（前進慢、資源多）或 **危險捷徑**（前進快、多遇敵、獎勵 ×1.3）。
- 探索到一半會有**精英怪攔路**，探索度達到 100% 後首領才會現身。
- 任務卡有「**前往**」按鈕，可以直接跳到要去的地方；畫面上方隨時會顯示目前的主線目標。

### 🧠 為學習而設計
- **錯題筆記＋SRS 遺忘曲線**：答錯的題目會自動收錄，依 +1、+3、+7 天排程複習，連續答對 4 次即完全掌握。
- **沉浸式刷題**：在「修練」裡不打怪、不計時地連續答題，可依難度、題型、題數篩選，也能只練錯題。
- **FAQ 側邊欄**：畫面右側的「📖 FAQ」隨時展開常見問題。
- **答錯解析**：預設只顯示正解與一句重點，想深入了解再展開完整解析。
- **三段沉浸模式**：標準（假名＋中文）→ 進階（無假名）→ 全日文；任何時候都可以「偷看中譯」。
- 題目與對話都有**日文語音朗讀**，可切換一般與慢速。
- 閱讀副本（長文測驗）、試煉神殿（限時綜合測驗）、每日特訓。

### 🎨 16-bit 像素風
- 主角、城鎮居民與 21 隻怪物都是像素風立繪。
- 統一的 16×16 像素圖示，不同裝置看起來都一樣。
- 城鎮 NPC 有好感度與 AVG 式對話，可以練習在不同場合使用敬語。

---

## 操作說明

1. 在標題畫面選「踏上新旅途」，取名並選擇職業（言靈劍士／古籍學者／音韻旅藝人）；預設採「動態自適應・N4 起步」，也可展開進階選項切換難度。
2. 創角後可跟著引導精靈 **コトハ（詞葉）** 直接打第一場言靈試煉，或先到城鎮與居民對話；隨時可在右上角 ⚙ 選單點「❓ 玩法」重看速覽。
3. 戰鬥中選出正確答案即可攻擊；答得又快又準可以觸發破防和 FEVER。
4. 在「**修練**」的錯題筆記複習到期的錯題，在「**旅人**」整理裝備、學習技能，在「**手帳**」領取任務與每日特訓獎勵。
5. 存檔視窗支援下載／上傳 `.json` 存檔檔案（亦可展開手動複製引繼碼），換電腦或手機時直接匯入即可繼續遊玩。

建議開啟音效，體驗日文語音朗讀。

---

## 在本機執行

這是純前端專案（HTML、CSS、JavaScript），不需要建置流程，也不用安裝任何套件（字型由 Google Fonts 線上載入）。

```bash
git clone https://github.com/hinayoumiya-0721/kotodama-no-tabi.git
cd kotodama-no-tabi
node tools/serve.js    # 或任何靜態檔案伺服器，例如 npx serve . / python -m http.server
```

接著用瀏覽器開啟 <http://127.0.0.1:5173/>。建議透過本機伺服器開啟，不要直接雙擊 `index.html`。

### 測試

```bash
node tests/save-and-srs.test.js
```

共 50 項測試，涵蓋存檔匯入防護與非 JSON 攔截、畫面縮放設定、問題回報診斷、SRS 規則、任務目的地、朗讀防洩題、新手引導、沉浸式刷題、PWA 快取清單與成就／Toast 通知精簡。只需要 Node.js，不用安裝其他套件。

修改題庫後可以先跑 `node tools/validate-questions.js`，檢查題號、選項、answerIndex 與 `<ruby>` 標籤。GitHub Actions 會在每個 PR 自動跑這兩項檢查。

### 重新產生像素圖示

圖示的原始定義在 `tools/gen-pixel-icons.js`（每個圖示是一張 16×16 的字元格子）。修改後執行：

```bash
node tools/gen-pixel-icons.js
```

輸出會寫到 `assets/icons/`，同時產生預覽頁 `assets/icons/preview.html`。

### 其他工具

| 指令 | 用途 |
|---|---|
| `node tools/serve.js` | 本機伺服器（預設 port 5173），也負責把宣傳影片產生器的輸出存回硬碟 |
| `node tools/validate-questions.js` | 題庫檢查（題號、選項、answerIndex、`<ruby>` 標籤） |
| `node tools/gen-dlc-questions.js` | 由 `tools/dlc-questions/` 的簡寫格式產生擴充題庫 `data/questions/dlc-*.js` |
| `node tools/gen-listening.js` | 由檔案內的題目清單產生 `data/questions/listening.js`（`{漢字\|かな}` 自動轉成注音假名） |
| `node tools/gen-sw-precache.js` | 更新離線快取清單；新增／刪除遊戲檔案或發版前執行 |
| `node tools/read-pptx.js <檔案.pptx>` | 列出 PowerPoint 每頁的文字、圖片與備忘稿，用來比對簡報的修改 |

另外兩個獨立資料夾：

- `promo/`：30 秒遊戲預告片產生器，說明見 [promo/README.md](promo/README.md)。
- `presentation/`：自主學習成果發表簡報（可編輯、可匯出 PPTX），說明見 [presentation/README.md](presentation/README.md)。

---

## 專案結構

```
index.html            主頁面
js/                   遊戲程式（依功能分檔，載入順序見 index.html）
  core.js             常數、工具函式、音效包裝、立繪
  state.js            存檔結構與清理、儲存、能力值、道具與成長
  ui.js               提示與視窗、HUD、畫面切換、標題與創角
  town.js             城鎮、NPC 對話、商店
  explore.js          世界地圖與區域探索
  battle.js           戰鬥、動態難度、解說視窗
  reading-shrine.js   閱讀副本與試煉神殿
  jobs.js             職業切換
  drill-faq-pwa.js    沉浸式刷題、PWA 安裝、FAQ
  menus.js            角色、技能樹、背包、任務、圖鑑
  save-ui.js          存檔視窗、問題回報、開發測試工具
  story.js            區域劇情播放器（打字機、跳過、劇情回顧）
  main.js             事件綁定、啟動、window.Game
data.js               區域、敵人、道具、NPC 等資料（組裝題庫）
dlc_data.js           外傳區域「星詠みの離宮」的區域、魔物、裝備、任務與閱讀副本
data/questions/       題庫（依區域 r1–r6、JLPT 模擬題 N3/N2/N1、聽力題、擴充題 dlc-n4～n1 分檔）
data/story.js         7 個區域的劇情對話
sw.js                 離線快取（Service Worker）
manifest.webmanifest  PWA 安裝設定
style.css             基礎版面與響應式排版
pixel-theme.css       16-bit 像素風主題（載入在 style.css 之後）
audio.js              Web Audio 音效與語音朗讀
svg_art.js            向量備援圖（沒有立繪圖檔時使用）
assets/portraits/     主角與城鎮居民立繪
assets/monsters/      怪物立繪與生圖提示詞（PROMPTS.md）
assets/icons/         像素 UI 圖示
tools/                本機伺服器、題庫檢查、聽力題／擴充題／圖示／快取清單產生器、PPTX 讀取器
tests/                自動化測試
promo/                預告片產生器（舊版安靜風格在 calm.html；輸出在 promo/out/，不進 git）
presentation/         成果發表簡報
CHANGELOG.md          更新日誌
```

---

## 更新日誌

各版本的變更請見 [CHANGELOG.md](CHANGELOG.md)，最新版本為 **v2.1.1**。

## 製作

- 遊戲設計與開發：hinayoumiya-0721
- 角色與怪物立繪：AI 生成後整理
- 開發協作：Gemini、Claude
