# Apple Service Vault (`v0.1.0`)

專為 Apple 裝置維修與門市諮詢打造的純前端速查系統，整合 **PWA 離線安裝**、**Python 自動爬蟲排程**、日期換算、90 天零件保固推算、OS／Apple Pencil 相容性查詢與台灣官網新品售價比較。

🔗 **線上使用（GitHub Pages）：** `https://<你的帳號>.github.io/<專案名稱>/`

---

## 核心功能 (`v0.1.0`)

* **民國與西元日期換算**：雙向即時換算，支援輸入滿位自動跳格與 `Enter` 直接套用為保固基準取件日。
* **原廠零件 90 天保固對照**：自動標示星期（高亮週末）、門市建議截止日（提早 1 日因應美西結算）與**剩餘／過保天數**。
* **OS 系統相容性查詢**：涵蓋 iPhone、iPad、Mac、Apple Watch，支援 `endoflife.date` API 即時同步與 `localStorage` 版本號自動合併。
* **Apple Pencil 雙向相容性查詢**：支援「iPad 查 Pencil」與「Pencil 查 iPad」雙向檢索（含轉接器需求提醒）。
* **台灣官網新品售價、詳細規格與並排比較**：
  * 開啟網頁自動讀取爬蟲產出的 `data/prices.json`。
  * 點擊卡片進入獨立詳細資料頁（支援 `#product=<ID>` 網址列 Hash 路由與瀏覽器上一頁返回），並自動連動該機型的最高支援 OS 與相容 Pencil 清單。
  * **機型並排規格比較（Compare Mode）**：勾選 2–3 款同分類機型即可並排對照價差與差異規格。
* **全域模糊搜尋 & 行動裝置適配**：支援 `Ctrl+K` / `⌘K` 去空白多關鍵字跨模組搜尋、深淺色主題、手機／平板 RWD 排版。
* **PWA 離線化**：支援在電腦（Chrome / Edge）與 iPad / iPhone（Safari 加入主畫面）安裝為獨立視窗 App，斷網仍可完整查詢。

---

## 專案結構

```text
.
├── index.html                          # 主頁面、詳細規格頁與各互動 Modal
├── style.css                           # 純色深淺色主題與手機／平板 RWD 樣式
├── script.js                           # 互動邏輯、自動讀取 prices.json 與 PWA 註冊
├── manifest.json                       # PWA 應用程式設定檔 (v0.1.0)
├── sw.js                               # Service Worker 離線快取引擎
├── icons/
│   ├── icon-192.png                    # PWA / iOS 主畫面圖示 (192x192)
│   └── icon-512.png                    # PWA 啟動圖示 (512x512)
├── data/
│   └── prices.json                     # 爬蟲自動產出的最新台灣官網售價檔
├── scraper/
│   ├── fetch_apple_prices.py           # Playwright Apple 台灣官網價格爬蟲
│   └── requirements.txt                # Python 相依套件
├── .github/
│   └── workflows/
│       └── update_prices.yml           # GitHub Actions 每日 08:00 自動爬蟲排程
└── README.md
```

---

## 部署至 GitHub Pages 與啟用自動爬蟲

1. 將整個資料夾內容推送至 GitHub Repository（公開儲存庫）：
   ```powershell
   git init
   git add .
   git commit -m "release: v0.1.0"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<專案名稱>.git
   git push -u origin main
   ```
2. **啟用 GitHub Pages**：進入 **Settings → Pages** → Source 選 `Deploy from a branch` → Branch 選 `main` 與 `/ (root)` → Save。
3. **啟用每日自動爬蟲**：進入 **Settings → Actions → General** → 將 Workflow permissions 設為 **Read and write permissions** → Save。之後每天台灣時間早上 08:00 會自動爬取並更新 `data/prices.json`，亦可到 **Actions → Update Apple TW Prices → Run workflow** 手動觸發。
4. **安裝為 PWA 離線 App**：
   * **電腦（Chrome / Edge）**：開啟 GitHub Pages 網址後點擊右上角「**＋ 安裝 App**」。
   * **iPad / iPhone（Safari）**：點擊「分享」→「**加入主畫面**」。

## 本機測試（Windows PowerShell）

```powershell
# 啟動本機預覽伺服器（支援 PWA 與自動讀取 data/prices.json）
python -m http.server 8000

# 手動執行爬蟲更新 data/prices.json
pip install -r scraper/requirements.txt
playwright install chromium
python scraper/fetch_apple_prices.py
```
