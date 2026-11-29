# 宣傳影片產生器

`index.html` 用 canvas 逐格畫出 30 秒的遊戲預告片（1920×1080、30fps），再用瀏覽器內建的 WebCodecs 轉成 H.264＋AAC 的 MP4。畫面素材使用遊戲裡的立繪與真實題目，配樂（128 BPM、16 小節）在頁面裡即時合成。

剪接段落（每段都對齊小節）：

| 時間 | 段落 |
|---|---|
| 0–3.8 秒 | 開場：沉默魔王剪影、「言葉が、奪われた。」 |
| 3.8–7.5 秒 | 七區首領快剪，每拍一位 |
| 7.5–11.3 秒 | 標題砸下 |
| 11.3–18.8 秒 | 戰鬥：答題 → 四連擊 → WEAKNESS BREAK → 擊破 |
| 18.8–22.5 秒 | 功能快閃：948 題、7 區、聽力、SRS |
| 22.5–26.3 秒 | 最終首領アストラリス登場 |
| 26.3–30 秒 | 結尾卡與網址 |

舊版的安靜風格影片保留在 `calm.html`（輸出檔名 `kotodama-promo-30s.mp4`）。

## 輸出影片

1. 在專案根目錄啟動本機伺服器：`node tools/serve.js`
2. 用 Chrome 或 Edge 開 <http://127.0.0.1:5173/promo/>，等畫面出現「ready」。
3. 打開開發者工具的 Console，執行：

   ```js
   await renderVideo()
   ```

   約 20 秒後，影片會存到 `promo/out/kotodama-trailer-30s.mp4`（約 20 MB）。簡報用的是 `presentation/assets/promo.mp4`，更新時把它複製過去。

## 其他用法

- 只看某一秒的畫面：網址加 `?t=秒數`，例如 `/promo/?t=15.6`。
- 並排檢查多個畫格：`show([3.9, 7.8, 15.6])`。
- 先聽配樂（不輸出影片）：`await playAudio()`。
- 輸出高解析度靜態圖：`await exportStills([9.5])`，會存成 `promo/out/still-9_5.png`。
- 時間軸、文字和配樂都在 `index.html` 的 `scene*()` 函式與 `renderAudio()`，修改後重新整理即可預覽。

需要網路載入 Google Fonts 與 mp4-muxer（jsDelivr）。`promo/out/` 不會提交進 git。
