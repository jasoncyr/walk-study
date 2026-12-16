# 走讀導覽備課筆記（walk-study）

線上走讀影片與實地踏查的導覽參考資料庫，包含首頁分類目錄系統與全站側欄索引。

## 線上瀏覽
- 首頁目錄：https://jasoncyr.github.io/walk-study/

## 專案結構
- `index.html`：首頁目錄（支援搜尋、四季快速跳轉、主題複選篩選）
- `assets/site-data.js`：全站篇目資料（首頁與各分頁側欄共用）
- `assets/site-nav.js`：自動載入桌機固定側欄、手機下拉選單與文末上下篇導覽
- `thumbs/`：首頁卡片封面縮圖（檔名對應 `site-data.js` 的 `k` 值）
- `walks/<slug>/index.html`：各篇走讀分頁

## 如何新增下一篇走讀筆記
1. 在 `walks/<新代號>/` 建立 `index.html`（於 `<html>` 加上 `data-walk-key="<新代號>" data-root-path="../../"`，並在 `</body>` 前引入 `../../assets/site-data.js` 與 `../../assets/site-nav.js`）。
2. 放一張封面圖至 `thumbs/<新代號>.jpg`。
3. 在 `assets/site-data.js` 的 `SITE_SERIES` 陣列最上方新增一筆系列資料，並在 `versions` 列出敘事版與檢索版，推送至 `main` 分支即可自動更新首頁與所有分頁側欄（`SITE_WALKS` 由 `SITE_SERIES` 自動產生，不需手動編輯）。
