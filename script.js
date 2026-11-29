/* ==========================================================================
   1. DOM 元素選取與全域變數宣告 (DOM Elements & State Declarations)
   ========================================================================== */
const picker = document.getElementById("datePicker");
const tbody = document.getElementById("tableBody");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeText = document.getElementById("themeText");
const glassToast = document.getElementById("glassToast");

// 日期轉換器 DOM 元素
const rocYear = document.getElementById("rocYear");
const rocMonth = document.getElementById("rocMonth");
const rocDay = document.getElementById("rocDay");
const rocDisplay = document.getElementById("rocDisplay");

const adYear = document.getElementById("adYear");
const adMonth = document.getElementById("adMonth");
const adDay = document.getElementById("adDay");
const adDisplay = document.getElementById("adDisplay");

const btnApplyConverterDate = document.getElementById("btnApplyConverterDate");
const btnResetConverterToday = document.getElementById("btnResetConverterToday");
const btnWarrantyToday = document.getElementById("btnWarrantyToday");
const panelWarranty = document.getElementById("panelWarranty");

// OS 相容性與版本查詢中心 DOM 元素
const syncDot = document.getElementById("syncDot");
const syncStatusText = document.getElementById("syncStatusText");
const btnLiveSync = document.getElementById("btnLiveSync");
const btnOpenCustomModal = document.getElementById("btnOpenCustomModal");
const osCategoryTabBtns = document.querySelectorAll("#osCategoryTabs .os-tab-btn");

const deviceSelect = document.getElementById("deviceSelect");
const osVersionSelect = document.getElementById("osVersionSelect");
const deviceCountLabel = document.getElementById("deviceCountLabel");
const osCountLabel = document.getElementById("osCountLabel");
const quickSearchInput = document.getElementById("quickSearchInput");
const btnClearQuickSearch = document.getElementById("btnClearQuickSearch");

const compatBanner = document.getElementById("compatBanner");
const verdictIcon = document.getElementById("verdictIcon");
const verdictTitle = document.getElementById("verdictTitle");
const verdictSubtitle = document.getElementById("verdictSubtitle");
const verdictMetaPills = document.getElementById("verdictMetaPills");

const leftSubcardTitle = document.getElementById("leftSubcardTitle");
const leftSubcardBadge = document.getElementById("leftSubcardBadge");
const deviceVersionList = document.getElementById("deviceVersionList");

const rightSubcardTitle = document.getElementById("rightSubcardTitle");
const rightSubcardBadge = document.getElementById("rightSubcardBadge");
const osSupportedDevicesList = document.getElementById("osSupportedDevicesList");

// 自訂資料庫維護 Modal DOM 元素
const customDataModal = document.getElementById("customDataModal");
const btnCloseModalTop = document.getElementById("btnCloseModalTop");
const modalRecordType = document.getElementById("modalRecordType");
const modalCategory = document.getElementById("modalCategory");

const deviceFieldIds = [
  "fieldDeviceName",
  "fieldDeviceYear",
  "fieldDeviceChip",
  "fieldDeviceMinOS",
  "fieldDeviceMaxOS",
  "fieldDeviceNote"
];
const osFieldIds = [
  "fieldOSMajor",
  "fieldOSName",
  "fieldOSLatest",
  "fieldOSDate",
  "fieldOSNote"
];

const inputDevName = document.getElementById("inputDevName");
const inputDevYear = document.getElementById("inputDevYear");
const inputDevChip = document.getElementById("inputDevChip");
const inputDevMinOS = document.getElementById("inputDevMinOS");
const inputDevMaxOS = document.getElementById("inputDevMaxOS");
const inputDevNote = document.getElementById("inputDevNote");

const inputOSMajor = document.getElementById("inputOSMajor");
const inputOSName = document.getElementById("inputOSName");
const inputOSLatest = document.getElementById("inputOSLatest");
const inputOSDate = document.getElementById("inputOSDate");
const inputOSNote = document.getElementById("inputOSNote");

const btnResetCustomDB = document.getElementById("btnResetCustomDB");
const btnCancelModal = document.getElementById("btnCancelModal");
const btnSaveCustomRecord = document.getElementById("btnSaveCustomRecord");

// 內建預設 Apple OS 相容性與版本資料庫
const DEFAULT_OS_DB = {
  iphone: {
    apiOsSlug: "ios",
    apiDeviceSlug: "iphone",
    osLabel: "iOS",
    versions: [
      { major: 27, name: "iOS 27", latest: "27.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "支援 A13 Bionic (iPhone 11) 及後續機型，搭載新一代 Siri AI 與 Apple Intelligence" },
      { major: 26, name: "iOS 26", latest: "26.7.2", released: "2026-10-26", activeSupport: false, securitySupport: true, note: "支援 A13 Bionic (iPhone 11 / SE 2) 及後續機型，導入 Liquid Glass 設計" },
      { major: 18, name: "iOS 18", latest: "18.7.11", released: "2026-10-26", activeSupport: false, securitySupport: true, note: "iPhone XS / XS Max / XR 最高支援之最終版本" },
      { major: 17, name: "iOS 17", latest: "17.7.7", released: "2025-05-13", activeSupport: false, securitySupport: false, note: "支援 A12 Bionic 及後續機型" },
      { major: 16, name: "iOS 16", latest: "16.7.16", released: "2026-05-11", activeSupport: false, securitySupport: true, note: "iPhone 8 / 8 Plus / iPhone X 最高支援之最終版本" },
      { major: 15, name: "iOS 15", latest: "15.8.8", released: "2026-05-11", activeSupport: false, securitySupport: true, note: "iPhone 6s / 7 系列 / SE (第1代) 最高支援之最終版本" }
    ],
    devices: [
      { id: "ip-duo", name: "iPhone Duo", year: 2026, chip: "A20 Pro", minOS: 27, maxOS: 27, ai: true, note: "出廠預載 iOS 27，完整支援 Apple Intelligence" },
      { id: "ip-18pm", name: "iPhone 18 Pro / 18 Pro Max", year: 2026, chip: "A20 Pro", minOS: 27, maxOS: 27, ai: true, note: "出廠預載 iOS 27，完整支援 Apple Intelligence" },
      { id: "ip-17e", name: "iPhone 17e", year: 2026, chip: "A19", minOS: 26, maxOS: 27, ai: true, note: "出廠 iOS 26，支援升級 iOS 27 與 Apple Intelligence" },
      { id: "ip-17pm", name: "iPhone 17 Pro / 17 Pro Max", year: 2025, chip: "A19 Pro", minOS: 26, maxOS: 27, ai: true, note: "出廠 iOS 26，完整支援 Apple Intelligence" },
      { id: "ip-17air", name: "iPhone 17 Air", year: 2025, chip: "A19", minOS: 26, maxOS: 27, ai: true, note: "超薄機身，支援 iOS 26 ~ iOS 27 與 Apple Intelligence" },
      { id: "ip-17", name: "iPhone 17", year: 2025, chip: "A19", minOS: 26, maxOS: 27, ai: true, note: "出廠 iOS 26，完整支援 Apple Intelligence" },
      { id: "ip-16e", name: "iPhone 16e", year: 2025, chip: "A18", minOS: 18, maxOS: 27, ai: true, note: "搭載 Apple C1 數據機與 A18，支援 Apple Intelligence" },
      { id: "ip-16pm", name: "iPhone 16 Pro / 16 Pro Max", year: 2024, chip: "A18 Pro", minOS: 18, maxOS: 27, ai: true, note: "完整支援 iOS 18 ~ iOS 27 及 Apple Intelligence" },
      { id: "ip-16", name: "iPhone 16 / 16 Plus", year: 2024, chip: "A18", minOS: 18, maxOS: 27, ai: true, note: "完整支援 iOS 18 ~ iOS 27 及 Apple Intelligence" },
      { id: "ip-15pm", name: "iPhone 15 Pro / 15 Pro Max", year: 2023, chip: "A17 Pro", minOS: 17, maxOS: 27, ai: true, note: "支援 Apple Intelligence，可升級至最新 iOS 27" },
      { id: "ip-15", name: "iPhone 15 / 15 Plus", year: 2023, chip: "A16 Bionic", minOS: 17, maxOS: 27, ai: false, note: "可升級至最新 iOS 27（不支援裝置端 Apple Intelligence）" },
      { id: "ip-14pm", name: "iPhone 14 Pro / 14 Pro Max", year: 2022, chip: "A16 Bionic", minOS: 16, maxOS: 27, ai: false, note: "支援 iOS 16 ~ iOS 27" },
      { id: "ip-14", name: "iPhone 14 / 14 Plus", year: 2022, chip: "A15 Bionic", minOS: 16, maxOS: 27, ai: false, note: "支援 iOS 16 ~ iOS 27" },
      { id: "ip-se3", name: "iPhone SE (第 3 代)", year: 2022, chip: "A15 Bionic", minOS: 15, maxOS: 27, ai: false, note: "Touch ID 機型，支援升級至最新 iOS 27" },
      { id: "ip-13pm", name: "iPhone 13 Pro / 13 Pro Max", year: 2021, chip: "A15 Bionic", minOS: 15, maxOS: 27, ai: false, note: "支援 iOS 15 ~ iOS 27" },
      { id: "ip-13", name: "iPhone 13 / 13 mini", year: 2021, chip: "A15 Bionic", minOS: 15, maxOS: 27, ai: false, note: "支援 iOS 15 ~ iOS 27" },
      { id: "ip-12pm", name: "iPhone 12 Pro / 12 Pro Max", year: 2020, chip: "A14 Bionic", minOS: 14, maxOS: 27, ai: false, note: "支援 iOS 14 ~ iOS 27" },
      { id: "ip-12", name: "iPhone 12 / 12 mini", year: 2020, chip: "A14 Bionic", minOS: 14, maxOS: 27, ai: false, note: "支援 iOS 14 ~ iOS 27" },
      { id: "ip-se2", name: "iPhone SE (第 2 代)", year: 2020, chip: "A13 Bionic", minOS: 13, maxOS: 27, ai: false, note: "A13 晶片，可升級至 iOS 26 / iOS 27" },
      { id: "ip-11pm", name: "iPhone 11 Pro / 11 Pro Max", year: 2019, chip: "A13 Bionic", minOS: 13, maxOS: 27, ai: false, note: "支援升級至 iOS 26 / iOS 27" },
      { id: "ip-11", name: "iPhone 11", year: 2019, chip: "A13 Bionic", minOS: 13, maxOS: 27, ai: false, note: "支援升級至 iOS 26 / iOS 27" },
      { id: "ip-xs", name: "iPhone XS / XS Max / XR", year: 2018, chip: "A12 Bionic", minOS: 12, maxOS: 18, ai: false, note: "最高支援至 iOS 18（無法升級 iOS 26 / 27）" },
      { id: "ip-x8", name: "iPhone X / iPhone 8 / 8 Plus", year: 2017, chip: "A11 Bionic", minOS: 11, maxOS: 16, ai: false, note: "最高支援至 iOS 16" },
      { id: "ip-7", name: "iPhone 7 / 7 Plus / 6s / SE (1代)", year: 2016, chip: "A9 ~ A10", minOS: 9, maxOS: 15, ai: false, note: "最高支援至 iOS 15" }
    ]
  },
  ipad: {
    apiOsSlug: "ipados",
    apiDeviceSlug: "ipad",
    osLabel: "iPadOS",
    versions: [
      { major: 27, name: "iPadOS 27", latest: "27.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "支援 M 系列、A14 / A15 / A16 / A17 Pro / A20 Pro 與部分 A12Z 機型" },
      { major: 26, name: "iPadOS 26", latest: "26.7.2", released: "2026-10-26", activeSupport: false, securitySupport: true, note: "iPad (第8代)、iPad Air 3、iPad mini 5 最高支援版本" },
      { major: 18, name: "iPadOS 18", latest: "18.7.11", released: "2026-10-26", activeSupport: false, securitySupport: true, note: "iPad (第7代) 最高支援之最終版本" },
      { major: 17, name: "iPadOS 17", latest: "17.7.7", released: "2025-05-13", activeSupport: false, securitySupport: false, note: "iPad (第6代)、iPad Pro 10.5吋 / 12.9吋(第2代) 最高支援版本" },
      { major: 16, name: "iPadOS 16", latest: "16.7.16", released: "2026-05-11", activeSupport: false, securitySupport: true, note: "iPad (第5代)、iPad Pro (第1代) 最高支援版本" }
    ],
    devices: [
      { id: "ipad-air-m4", name: "iPad Air 11\" / 13\" (M4, 2026)", year: 2026, chip: "Apple M4", minOS: 26, maxOS: 27, ai: true, note: "完整支援 iPadOS 27、台前調度與 Apple Intelligence" },
      { id: "ipad-mini-a20", name: "iPad mini (A20 Pro, 2026)", year: 2026, chip: "A20 Pro", minOS: 27, maxOS: 27, ai: true, note: "出廠 iPadOS 27，完整支援 Apple Intelligence" },
      { id: "ipad-pro-m5", name: "iPad Pro 11\" / 13\" (M5, 2025)", year: 2025, chip: "Apple M5", minOS: 26, maxOS: 27, ai: true, note: "OLED 雙層串聯螢幕，支援 Apple Intelligence" },
      { id: "ipad-air-m3", name: "iPad Air 11\" / 13\" (M3, 2025)", year: 2025, chip: "Apple M3", minOS: 18, maxOS: 27, ai: true, note: "完整支援 iPadOS 18 ~ 27 與 Apple Intelligence" },
      { id: "ipad-a16", name: "iPad (A16, 第 11 代, 2025)", year: 2025, chip: "A16 Bionic", minOS: 18, maxOS: 27, ai: false, note: "支援升級至最新 iPadOS 27" },
      { id: "ipad-mini-a17", name: "iPad mini (A17 Pro, 2024)", year: 2024, chip: "A17 Pro", minOS: 18, maxOS: 27, ai: true, note: "支援 Apple Pencil Pro 與 Apple Intelligence" },
      { id: "ipad-pro-m4", name: "iPad Pro 11\" / 13\" (M4, 2024)", year: 2024, chip: "Apple M4", minOS: 17, maxOS: 27, ai: true, note: "完整支援 iPadOS 17 ~ 27 與 Apple Intelligence" },
      { id: "ipad-air-m2", name: "iPad Air 11\" / 13\" (M2, 2024)", year: 2024, chip: "Apple M2", minOS: 17, maxOS: 27, ai: true, note: "支援 Apple Intelligence 與最新 iPadOS 27" },
      { id: "ipad-pro-m2", name: "iPad Pro 11\"(4代) / 12.9\"(6代) (M2)", year: 2022, chip: "Apple M2", minOS: 16, maxOS: 27, ai: true, note: "支援 Apple Intelligence 與最新 iPadOS 27" },
      { id: "ipad-10", name: "iPad (第 10 代, 2022)", year: 2022, chip: "A14 Bionic", minOS: 16, maxOS: 27, ai: false, note: "支援 iPadOS 16 ~ iPadOS 27" },
      { id: "ipad-air-5", name: "iPad Air (第 5 代, M1, 2022)", year: 2022, chip: "Apple M1", minOS: 15, maxOS: 27, ai: true, note: "M1 晶片，支援 Apple Intelligence 與 iPadOS 27" },
      { id: "ipad-pro-m1", name: "iPad Pro 11\"(3代) / 12.9\"(5代) (M1)", year: 2021, chip: "Apple M1", minOS: 14, maxOS: 27, ai: true, note: "M1 晶片，支援 Apple Intelligence 與 iPadOS 27" },
      { id: "ipad-mini-6", name: "iPad mini (第 6 代, 2021)", year: 2021, chip: "A15 Bionic", minOS: 15, maxOS: 27, ai: false, note: "支援 iPadOS 15 ~ iPadOS 27" },
      { id: "ipad-9", name: "iPad (第 9 代, 2021)", year: 2021, chip: "A13 Bionic", minOS: 15, maxOS: 27, ai: false, note: "Home 鍵末代機型，支援至 iPadOS 27" },
      { id: "ipad-air-4", name: "iPad Air (第 4 代, 2020)", year: 2020, chip: "A14 Bionic", minOS: 14, maxOS: 27, ai: false, note: "支援 iPadOS 14 ~ iPadOS 27" },
      { id: "ipad-8", name: "iPad (第 8 代, 2020)", year: 2020, chip: "A12 Bionic", minOS: 14, maxOS: 26, ai: false, note: "最高支援至 iPadOS 26" },
      { id: "ipad-air3-mini5", name: "iPad Air (第3代) / iPad mini (第5代)", year: 2019, chip: "A12 Bionic", minOS: 12, maxOS: 26, ai: false, note: "最高支援至 iPadOS 26" },
      { id: "ipad-7", name: "iPad (第 7 代, 2019)", year: 2019, chip: "A10 Fusion", minOS: 13, maxOS: 18, ai: false, note: "最高支援至 iPadOS 18" },
      { id: "ipad-6", name: "iPad (第 6 代) / iPad Pro (2017)", year: 2018, chip: "A10 / A10X", minOS: 11, maxOS: 17, ai: false, note: "最高支援至 iPadOS 17" }
    ]
  },
  mac: {
    apiOsSlug: "macos",
    apiDeviceSlug: null,
    osLabel: "macOS",
    versions: [
      { major: 27, name: "macOS 27 Golden Gate", latest: "27.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "僅支援 Apple Silicon (M1~M5 / A18 Pro) 機種，全面停止支援 Intel Mac" },
      { major: 26, name: "macOS 26 Tahoe", latest: "26.7.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "末代支援少數 2019~2020 Intel Mac (MBP 16\" 2019, iMac 27\" 2020 等) 之版本" },
      { major: 15, name: "macOS 15 Sequoia", latest: "15.8.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "支援 2018~2020 多數 Intel Mac 與全系列 Apple Silicon" },
      { major: 14, name: "macOS 14 Sonoma", latest: "14.8.9", released: "2026-08-06", activeSupport: false, securitySupport: false, note: "MacBook Air (2018/2019 Intel) 最高支援版本" },
      { major: 13, name: "macOS 13 Ventura", latest: "13.7.8", released: "2025-08-20", activeSupport: false, securitySupport: false, note: "2017 iMac / MacBook Pro 最高支援版本" }
    ],
    devices: [
      { id: "mbp-m6", name: "MacBook Pro 14\" / 16\" (M6 系列, 2026)", year: 2026, chip: "Apple M6 系列", minOS: 27, maxOS: 27, ai: true, note: "出廠預載 macOS 27 Golden Gate，完整支援 Apple Intelligence" },
      { id: "imac-m6", name: "iMac 24-inch (M6, 2026)", year: 2026, chip: "Apple M6", minOS: 27, maxOS: 27, ai: true, note: "出廠預載 macOS 27 Golden Gate，4.5K Retina 顯示器" },
      { id: "mac-mini-m6", name: "Mac mini (M6, 2026)", year: 2026, chip: "Apple M6", minOS: 27, maxOS: 27, ai: true, note: "出廠預載 macOS 27 Golden Gate，精巧桌機" },
      { id: "mac-neo-2026", name: "MacBook Neo (13-inch, 2026)", year: 2026, chip: "A18 Pro", minOS: 26, maxOS: 27, ai: true, note: "輕巧 Apple Silicon 筆電，完整支援 macOS 27 Golden Gate 與 Apple Intelligence" },
      { id: "mbp-m5", name: "MacBook Pro 14\" / 16\" (M5 / Pro / Max)", year: 2025, chip: "Apple M5 系列", minOS: 26, maxOS: 27, ai: true, note: "完整支援 macOS 26 Tahoe ~ macOS 27 Golden Gate" },
      { id: "mba-m5", name: "MacBook Air 13\" / 15\" (M5, 2026)", year: 2026, chip: "Apple M5", minOS: 26, maxOS: 27, ai: true, note: "完整支援 macOS 27 Golden Gate 與 Apple Intelligence" },
      { id: "mba-m4", name: "MacBook Air 13\" / 15\" (M4, 2025)", year: 2025, chip: "Apple M4", minOS: 15, maxOS: 27, ai: true, note: "支援 macOS 15 ~ macOS 27" },
      { id: "mac-studio-2025", name: "Mac Studio (M4 Max / Ultra, 2025)", year: 2025, chip: "M4 Max / Ultra", minOS: 15, maxOS: 27, ai: true, note: "支援 macOS 15 ~ macOS 27" },
      { id: "mbp-m4", name: "MacBook Pro 14\" / 16\" (M4 系列, 2024)", year: 2024, chip: "Apple M4 系列", minOS: 15, maxOS: 27, ai: true, note: "支援 macOS 15 ~ macOS 27" },
      { id: "mac-mini-m4", name: "Mac mini (M4 / M4 Pro, 2024)", year: 2024, chip: "M4 / M4 Pro", minOS: 15, maxOS: 27, ai: true, note: "支援 macOS 15 ~ macOS 27" },
      { id: "imac-m4", name: "iMac 24-inch (M4, 2024)", year: 2024, chip: "Apple M4", minOS: 15, maxOS: 27, ai: true, note: "支援 macOS 15 ~ macOS 27" },
      { id: "mac-m3-all", name: "MacBook Pro / Air / iMac (M3 全系列)", year: 2023, chip: "Apple M3 系列", minOS: 14, maxOS: 27, ai: true, note: "完整支援至最新 macOS 27 Golden Gate" },
      { id: "mac-m2-all", name: "MacBook Pro / Air / mini / Studio / Pro (M2 全系列)", year: 2022, chip: "Apple M2 系列", minOS: 12, maxOS: 27, ai: true, note: "完整支援至最新 macOS 27 Golden Gate" },
      { id: "mac-m1-all", name: "MacBook Air / Pro / iMac / mini (M1 全系列)", year: 2020, chip: "Apple M1 系列", minOS: 11, maxOS: 27, ai: true, note: "Apple Silicon 初代，完整支援至 macOS 27 Golden Gate" },
      { id: "intel-tahoe-4", name: "MacBook Pro 16\"(2019) / 13\"(2020 4埠) / iMac 27\"(2020) / Mac Pro(2019)", year: 2020, chip: "Intel Core (9/10代) / Xeon", minOS: 10, maxOS: 26, ai: false, note: "末代支援 macOS 26 Tahoe 之 Intel 機型，不支援 macOS 27" },
      { id: "intel-sequoia", name: "MacBook Pro (2018) / iMac (2019) / iMac Pro (2017) / Mac mini (2018)", year: 2018, chip: "Intel Core (8/9代)", minOS: 10, maxOS: 15, ai: false, note: "最高支援至 macOS 15 Sequoia，無法升級 Tahoe 26 或 Golden Gate 27" },
      { id: "intel-sonoma", name: "MacBook Air (2018 / 2019 Intel)", year: 2018, chip: "Intel Core (8代)", minOS: 10, maxOS: 14, ai: false, note: "最高支援至 macOS 14 Sonoma" }
    ]
  },
  watch: {
    apiOsSlug: "watchos",
    apiDeviceSlug: "apple-watch",
    osLabel: "watchOS",
    versions: [
      { major: 27, name: "watchOS 27", latest: "27.2", released: "2026-10-26", activeSupport: true, securitySupport: true, note: "需搭配執行 iOS 27 之 iPhone 11 或後續機型；支援 Series 9~12、Ultra 2~4、SE 3" },
      { major: 26, name: "watchOS 26", latest: "26.7", released: "2026-09-14", activeSupport: false, securitySupport: true, note: "Series 6 / 7 / 8、SE (第2代)、初代 Ultra 最高支援之最終版本" },
      { major: 11, name: "watchOS 11", latest: "11.6", released: "2025-07-29", activeSupport: false, securitySupport: false, note: "支援 Series 6 及後續錶款" },
      { major: 10, name: "watchOS 10", latest: "10.6.1", released: "2024-08-19", activeSupport: false, securitySupport: false, note: "Series 4 / Series 5 / SE (第1代) 最高支援之最終版本" }
    ],
    devices: [
      // 1. Apple Watch Series 系列 (依代數由新到舊排列)
      { id: "aw-s12", group: "Apple Watch Series 系列", gen: 12, name: "Apple Watch Series 12", year: 2026, chip: "S12 SiP", minOS: 27, maxOS: 27, ai: true, note: "需配對安裝 iOS 27 之 iPhone 11 或後續機型" },
      { id: "aw-s11", group: "Apple Watch Series 系列", gen: 11, name: "Apple Watch Series 11", year: 2025, chip: "S11 SiP", minOS: 26, maxOS: 27, ai: true, note: "支援 watchOS 26 ~ watchOS 27" },
      { id: "aw-s10", group: "Apple Watch Series 系列", gen: 10, name: "Apple Watch Series 10", year: 2024, chip: "S10 SiP", minOS: 11, maxOS: 27, ai: false, note: "支援 watchOS 11 ~ watchOS 27" },
      { id: "aw-s9", group: "Apple Watch Series 系列", gen: 9, name: "Apple Watch Series 9", year: 2023, chip: "S9 SiP", minOS: 10, maxOS: 27, ai: false, note: "支援 watchOS 10 ~ watchOS 27" },
      { id: "aw-s8", group: "Apple Watch Series 系列", gen: 8, name: "Apple Watch Series 8", year: 2022, chip: "S8 SiP", minOS: 9, maxOS: 26, ai: false, note: "最高支援至 watchOS 26（不支援 watchOS 27）" },
      { id: "aw-s7", group: "Apple Watch Series 系列", gen: 7, name: "Apple Watch Series 7", year: 2021, chip: "S7 SiP", minOS: 8, maxOS: 26, ai: false, note: "最高支援至 watchOS 26" },
      { id: "aw-s6", group: "Apple Watch Series 系列", gen: 6, name: "Apple Watch Series 6", year: 2020, chip: "S6 SiP", minOS: 7, maxOS: 26, ai: false, note: "最高支援至 watchOS 26" },
      { id: "aw-s5", group: "Apple Watch Series 系列", gen: 5, name: "Apple Watch Series 5", year: 2019, chip: "S5 SiP", minOS: 6, maxOS: 10, ai: false, note: "最高支援至 watchOS 10" },
      { id: "aw-s4", group: "Apple Watch Series 系列", gen: 4, name: "Apple Watch Series 4", year: 2018, chip: "S4 SiP", minOS: 5, maxOS: 10, ai: false, note: "最高支援至 watchOS 10" },
      // 2. Apple Watch Ultra 系列 (依代數由新到舊排列)
      { id: "aw-u4", group: "Apple Watch Ultra 系列", gen: 4, name: "Apple Watch Ultra 4", year: 2026, chip: "S12 SiP", minOS: 27, maxOS: 27, ai: true, note: "需配對安裝 iOS 27 之 iPhone 11 或後續機型" },
      { id: "aw-u3", group: "Apple Watch Ultra 系列", gen: 3, name: "Apple Watch Ultra 3", year: 2025, chip: "S11 SiP", minOS: 26, maxOS: 27, ai: true, note: "支援 watchOS 26 ~ watchOS 27" },
      { id: "aw-u2", group: "Apple Watch Ultra 系列", gen: 2, name: "Apple Watch Ultra 2", year: 2023, chip: "S9 SiP", minOS: 10, maxOS: 27, ai: false, note: "支援 watchOS 10 ~ watchOS 27" },
      { id: "aw-u1", group: "Apple Watch Ultra 系列", gen: 1, name: "Apple Watch Ultra (第 1 代)", year: 2022, chip: "S8 SiP", minOS: 9, maxOS: 26, ai: false, note: "最高支援至 watchOS 26（不支援 watchOS 27）" },
      // 3. Apple Watch SE 系列 (依代數由新到舊排列)
      { id: "aw-se3", group: "Apple Watch SE 系列", gen: 3, name: "Apple Watch SE (第 3 代)", year: 2025, chip: "S10 SiP", minOS: 26, maxOS: 27, ai: false, note: "支援 watchOS 26 ~ watchOS 27" },
      { id: "aw-se2", group: "Apple Watch SE 系列", gen: 2, name: "Apple Watch SE (第 2 代)", year: 2022, chip: "S8 SiP", minOS: 9, maxOS: 26, ai: false, note: "最高支援至 watchOS 26（不支援 watchOS 27）" },
      { id: "aw-se1", group: "Apple Watch SE 系列", gen: 1, name: "Apple Watch SE (第 1 代)", year: 2020, chip: "S5 SiP", minOS: 7, maxOS: 10, ai: false, note: "最高支援至 watchOS 10" }
    ]
  }
};

let osDB = null;
let currentCategory = "iphone";


/* ==========================================================================
   2. 功能函式定義 (Function Definitions)
   ========================================================================== */

// --- 瀏覽器儲存與通用提示工具 ---
function safeGetStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (e) {}
}

function safeRemoveStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch (e) {}
}

function showToast(msg) {
  glassToast.textContent = msg;
  glassToast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    glassToast.classList.remove("show");
  }, 2800);
}

// 去空白＋多關鍵字亂序比對（例如 "iphone18"、"m4 air"、"pencilpro" 皆可命中）
function fuzzyMatchQuery(haystack, rawQuery) {
  const q = (rawQuery || "").trim().toLowerCase();
  if (!q) return true;
  const hay = (haystack || "").toLowerCase();
  const hayCompact = hay.replace(/\s+/g, "");
  const tokens = q.split(/\s+/).filter(Boolean);
  return tokens.every((tok) => hay.includes(tok) || hayCompact.includes(tok));
}

// 開啟任一 Modal 時鎖定底層頁面捲動，防止手機背景誤捲
function syncBodyScrollLock() {
  const modals = [
    document.getElementById("customDataModal"),
    document.getElementById("priceDataModal"),
    document.getElementById("compareModal"),
    document.getElementById("globalSearchModal")
  ];
  const anyOpen = modals.some((m) => m && m.classList.contains("open"));
  document.body.classList.toggle("modal-open", anyOpen);
}

// --- 民國與西元日期換算邏輯 ---
function updateOutputs() {
  const ry = parseInt(rocYear.value, 10);
  const rm = parseInt(rocMonth.value, 10);
  const rd = parseInt(rocDay.value, 10);

  const ay = parseInt(adYear.value, 10);
  const am = parseInt(adMonth.value, 10);
  const ad = parseInt(adDay.value, 10);

  if (!isNaN(ry) && !isNaN(rm) && !isNaN(rd)) {
    rocDisplay.textContent = `民國 ${ry} 年 ${String(rm).padStart(2, "0")} 月 ${String(rd).padStart(2, "0")} 日`;
  } else {
    rocDisplay.textContent = ry ? `民國 ${ry} 年 ...` : "--";
  }

  if (!isNaN(ay) && !isNaN(am) && !isNaN(ad)) {
    adDisplay.textContent = `${ay}-${String(am).padStart(2, "0")}-${String(ad).padStart(2, "0")}`;
  } else {
    adDisplay.textContent = ay ? `${ay} ...` : "--";
  }
}

function setConverterToToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();

  adYear.value = y;
  adMonth.value = m;
  adDay.value = d;

  rocYear.value = y - 1911;
  rocMonth.value = m;
  rocDay.value = d;

  updateOutputs();
}

function applyConverterDateToRight() {
  const ay = parseInt(adYear.value, 10);
  const am = parseInt(adMonth.value, 10);
  const ad = parseInt(adDay.value, 10);

  if (isNaN(ay) || isNaN(am) || isNaN(ad)) {
    showToast("請輸入完整的年月日");
    return;
  }

  const dateObj = new Date(ay, am - 1, ad);
  if (dateObj.getFullYear() !== ay || dateObj.getMonth() !== am - 1 || dateObj.getDate() !== ad) {
    showToast("輸入之日期無效，請確認年月日");
    return;
  }

  const isoDate = `${ay}-${String(am).padStart(2, "0")}-${String(ad).padStart(2, "0")}`;
  picker.value = isoDate;
  updateTable(isoDate);

  panelWarranty.style.borderColor = "var(--primary)";
  setTimeout(() => {
    panelWarranty.style.borderColor = "var(--glass-border)";
  }, 500);
}

// --- 零件 90 天保固對照邏輯 ---
function formatDate(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const WEEKDAY_LABELS = ["日", "一", "二", "三", "四", "五", "六"];

function formatWeekdayTag(dt) {
  const w = dt.getDay();
  const isWeekend = w === 0 || w === 6;
  return `<span class="weekday-tag ${isWeekend ? "is-weekend" : ""}">(${WEEKDAY_LABELS[w]})</span>`;
}

function updateTable(baseDateStr) {
  tbody.innerHTML = "";
  const [y, m, d] = baseDateStr.split("-").map(Number);
  const centerDate = new Date(y, m - 1, d);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const MS_PER_DAY = 86400000;

  for (let i = -7; i <= 0; i++) {
    const current = new Date(centerDate);
    current.setDate(current.getDate() + i);

    const usEnd = new Date(current);
    usEnd.setDate(usEnd.getDate() + 90);

    const safeEnd = new Date(usEnd);
    safeEnd.setDate(safeEnd.getDate() - 1);

    const diffDays = Math.round((safeEnd.getTime() - today.getTime()) / MS_PER_DAY);
    let remHtml = "";
    if (diffDays > 0) {
      remHtml = `<span class="warranty-rem rem-active">剩 ${diffDays} 天</span>`;
    } else if (diffDays === 0) {
      remHtml = `<span class="warranty-rem rem-today">今日截止</span>`;
    } else {
      remHtml = `<span class="warranty-rem rem-expired">已過保 ${Math.abs(diffDays)} 天</span>`;
    }

    const isSelected = i === 0;
    const tr = document.createElement("tr");
    if (isSelected) tr.className = "selected-row";

    tr.innerHTML = `
      <td>${formatDate(current)} ${formatWeekdayTag(current)}${isSelected ? ' <span class="badge-base">基準日</span>' : ""}</td>
      <td class="safe-col">${formatDate(safeEnd)} ${formatWeekdayTag(safeEnd)} ${remHtml}</td>
      <td class="sys-col">${formatDate(usEnd)} ${formatWeekdayTag(usEnd)} [US]</td>
    `;
    tbody.appendChild(tr);
  }
}

function pickWarrantyToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const todayStr = `${y}-${m}-${d}`;
  picker.value = todayStr;
  updateTable(todayStr);
}

// --- 系統深淺色主題控制 ---
function initTheme() {
  const savedTheme = safeGetStorage("service_vault_theme");
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    setTheme("dark");
  } else {
    setTheme("light");
  }
}

function setTheme(theme) {
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeText.textContent = "淺色模式";
    if (themeColorMeta) themeColorMeta.setAttribute("content", "#121214");
    safeSetStorage("service_vault_theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeText.textContent = "深色模式";
    if (themeColorMeta) themeColorMeta.setAttribute("content", "#f5f5f7");
    safeSetStorage("service_vault_theme", "light");
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  if (currentTheme === "dark") {
    setTheme("light");
  } else {
    setTheme("dark");
  }
}

// --- OS 相容性與版本查詢核心邏輯 ---
const OS_DB_SCHEMA_VERSION = "0.1.0";

function loadOSDatabase() {
  const fallback = JSON.parse(JSON.stringify(DEFAULT_OS_DB));
  fallback._schemaVersion = OS_DB_SCHEMA_VERSION;

  const saved = safeGetStorage("apple_os_compat_db_v2");
  if (!saved) return fallback;

  try {
    const parsed = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object") return fallback;

    // 版本號自動合併：保留使用者手動編輯，並自動補齊新發表的預設機型與系統版本
    if (parsed._schemaVersion !== OS_DB_SCHEMA_VERSION) {
      Object.keys(DEFAULT_OS_DB).forEach((cat) => {
        if (!parsed[cat]) {
          parsed[cat] = JSON.parse(JSON.stringify(DEFAULT_OS_DB[cat]));
          return;
        }
        const existingDevIds = new Set((parsed[cat].devices || []).map((d) => d.id));
        const newDevs = DEFAULT_OS_DB[cat].devices.filter((d) => !existingDevIds.has(d.id));
        if (newDevs.length > 0) {
          parsed[cat].devices = [...JSON.parse(JSON.stringify(newDevs)), ...(parsed[cat].devices || [])];
        }

        const existingMajors = new Set((parsed[cat].versions || []).map((v) => v.major));
        const newVers = DEFAULT_OS_DB[cat].versions.filter((v) => !existingMajors.has(v.major));
        if (newVers.length > 0) {
          parsed[cat].versions = [...JSON.parse(JSON.stringify(newVers)), ...(parsed[cat].versions || [])];
        }
      });
      parsed._schemaVersion = OS_DB_SCHEMA_VERSION;
      safeSetStorage("apple_os_compat_db_v2", JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    return fallback;
  }
}

function saveOSDatabase() {
  safeSetStorage("apple_os_compat_db_v2", JSON.stringify(osDB));
}

function isVersionSupportedByDevice(device, majorVer) {
  return majorVer >= device.minOS && majorVer <= device.maxOS;
}

function getWatchGroupAndGen(dev) {
  const name = dev.name || "";
  let group = dev.group || "";
  let groupOrder = 99;
  if (group.includes("Series") || /series/i.test(name)) {
    group = "Apple Watch Series 系列";
    groupOrder = 1;
  } else if (group.includes("Ultra") || /ultra/i.test(name)) {
    group = "Apple Watch Ultra 系列";
    groupOrder = 2;
  } else if (group.includes("SE") || /\bse\b/i.test(name)) {
    group = "Apple Watch SE 系列";
    groupOrder = 3;
  } else {
    group = "其他 Apple Watch 錶款";
    groupOrder = 4;
  }

  let gen = typeof dev.gen === "number" ? dev.gen : 0;
  if (!gen) {
    const m = name.match(/(\d+)/);
    gen = m ? parseInt(m[1], 10) : dev.year || 0;
  }
  return { group, groupOrder, gen };
}

function getOrderedDevices(cat, devices) {
  if (cat !== "watch") return devices.slice();
  return devices.slice().sort((a, b) => {
    const ga = getWatchGroupAndGen(a);
    const gb = getWatchGroupAndGen(b);
    if (ga.groupOrder !== gb.groupOrder) return ga.groupOrder - gb.groupOrder;
    return gb.gen - ga.gen;
  });
}

function switchOSCategory(cat) {
  currentCategory = cat;
  osCategoryTabBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-cat") === cat);
  });
  quickSearchInput.value = "";
  populateSelectors();
  renderOSCompatibilityView();
}

function populateSelectors(filterKeyword = "") {
  const catData = osDB[currentCategory];
  const prevDevId = deviceSelect.value;
  const prevOsMajor = parseInt(osVersionSelect.value, 10);

  const kw = filterKeyword.trim().toLowerCase();
  const filteredDevices = catData.devices.filter((d) => {
    if (!kw) return true;
    const hay = `${d.name} ${d.chip} ${d.year} ${d.note || ""} ${catData.osLabel}`;
    return fuzzyMatchQuery(hay, kw);
  });

  deviceSelect.innerHTML = "";
  const rawList = filteredDevices.length > 0 ? filteredDevices : catData.devices;
  const listToUse = getOrderedDevices(currentCategory, rawList);

  if (currentCategory === "watch") {
    const groupsMap = new Map();
    listToUse.forEach((dev) => {
      const { group } = getWatchGroupAndGen(dev);
      if (!groupsMap.has(group)) groupsMap.set(group, []);
      groupsMap.get(group).push(dev);
    });
    groupsMap.forEach((devs, groupLabel) => {
      const optgroup = document.createElement("optgroup");
      optgroup.label = groupLabel;
      devs.forEach((dev) => {
        const opt = document.createElement("option");
        opt.value = dev.id;
        opt.textContent = `${dev.name}  [最高支援 ${catData.osLabel} ${dev.maxOS}]`;
        optgroup.appendChild(opt);
      });
      deviceSelect.appendChild(optgroup);
    });
  } else {
    listToUse.forEach((dev) => {
      const opt = document.createElement("option");
      opt.value = dev.id;
      opt.textContent = `${dev.name}  [最高支援 ${catData.osLabel} ${dev.maxOS}]`;
      deviceSelect.appendChild(opt);
    });
  }

  if (prevDevId && listToUse.some((d) => d.id === prevDevId)) {
    deviceSelect.value = prevDevId;
  }

  osVersionSelect.innerHTML = "";
  catData.versions
    .slice()
    .sort((a, b) => b.major - a.major)
    .forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.major;
      opt.textContent = `${v.name} (最新：${v.latest})`;
      osVersionSelect.appendChild(opt);
    });

  if (!isNaN(prevOsMajor) && catData.versions.some((v) => v.major === prevOsMajor)) {
    osVersionSelect.value = prevOsMajor;
  }

  deviceCountLabel.textContent = kw
    ? `篩選出 ${filteredDevices.length} 款機型`
    : `共 ${catData.devices.length} 款機型`;
  osCountLabel.textContent = `共 ${catData.versions.length} 個主要版本`;
}

function onQuickSearch() {
  const kw = quickSearchInput.value;
  populateSelectors(kw);
  renderOSCompatibilityView();
}

function clearQuickSearch() {
  quickSearchInput.value = "";
  populateSelectors("");
  renderOSCompatibilityView();
}

function onDeviceOrOSChange() {
  renderOSCompatibilityView();
}

function selectSpecificVersion(major) {
  osVersionSelect.value = major;
  renderOSCompatibilityView();
}

function selectSpecificDevice(devId) {
  if (!Array.from(deviceSelect.options).some((o) => o.value === devId)) {
    quickSearchInput.value = "";
    populateSelectors("");
  }
  deviceSelect.value = devId;
  renderOSCompatibilityView();
}

function renderOSCompatibilityView() {
  const catData = osDB[currentCategory];
  const selectedDev = catData.devices.find((d) => d.id === deviceSelect.value) || catData.devices[0];
  const selectedMajor = parseInt(osVersionSelect.value, 10);
  const selectedVer = catData.versions.find((v) => v.major === selectedMajor) || catData.versions[0];

  if (!selectedDev || !selectedVer) return;

  const supported = isVersionSupportedByDevice(selectedDev, selectedVer.major);
  const maxVerObj = catData.versions.find((v) => v.major === selectedDev.maxOS);
  const maxVerLatestStr = maxVerObj ? ` (${maxVerObj.latest})` : "";
  const highestCatMajor = Math.max(...catData.versions.map((v) => v.major));

  // 1. 更新判定橫幅
  compatBanner.className = `compat-result-banner ${supported ? "status-supported" : "status-unsupported"}`;
  verdictIcon.textContent = supported ? "✓" : "✕";

  if (supported) {
    verdictTitle.textContent = `${selectedDev.name} 可安裝 ${selectedVer.name}`;
    verdictSubtitle.textContent = `最高可升級至 ${catData.osLabel} ${selectedDev.maxOS}${maxVerLatestStr} · 出廠系統 ${catData.osLabel} ${selectedDev.minOS} · ${selectedDev.note}`;
  } else {
    const reason =
      selectedVer.major < selectedDev.minOS
        ? `低於出廠系統 (${catData.osLabel} ${selectedDev.minOS})，無法降級`
        : `此機型最高僅支援至 ${catData.osLabel} ${selectedDev.maxOS}，無法升級 ${selectedVer.name}`;
    verdictTitle.textContent = `${selectedDev.name} 不相容 ${selectedVer.name}`;
    verdictSubtitle.textContent = `${reason} · ${selectedDev.note}`;
  }

  verdictMetaPills.innerHTML = `
    <div class="meta-pill hero-max-pill">
      <span class="meta-label">★ 該機型最高支援</span>
      <strong class="meta-val">${catData.osLabel} ${selectedDev.maxOS}${maxVerLatestStr}</strong>
    </div>
    <div class="meta-pill">
      <span class="meta-label">出廠 ~ 最高區間</span>
      <strong class="meta-val">${catData.osLabel} ${selectedDev.minOS} → ${selectedDev.maxOS}</strong>
    </div>
    <div class="meta-pill">
      <span class="meta-label">硬體晶片 / 年份</span>
      <strong class="meta-val">${selectedDev.chip} (${selectedDev.year})</strong>
    </div>
    <div class="meta-pill">
      <span class="meta-label">所選 ${selectedVer.name} 最新版</span>
      <strong class="meta-val">v${selectedVer.latest}</strong>
    </div>
  `;

  // 2. 左欄：此裝置對各版本的支援狀態
  leftSubcardTitle.textContent = `${selectedDev.name} 支援版本`;
  leftSubcardBadge.textContent = `最高支援：${catData.osLabel} ${selectedDev.maxOS}`;

  deviceVersionList.innerHTML = "";

  catData.versions
    .slice()
    .sort((a, b) => b.major - a.major)
    .forEach((v) => {
      const isCompat = isVersionSupportedByDevice(selectedDev, v.major);
      const isCurrentSelected = v.major === selectedVer.major;
      const isMaxCeiling = v.major === selectedDev.maxOS;

      let badgeHtml = "";
      if (!isCompat) {
        badgeHtml = `<span class="status-badge badge-incompatible">${v.major < selectedDev.minOS ? "低於出廠" : "不支援"}</span>`;
      } else if (v.activeSupport) {
        badgeHtml = `<span class="status-badge badge-supported">支援 · 現役</span>`;
      } else if (v.securitySupport) {
        badgeHtml = `<span class="status-badge badge-security">支援 · 安全維護</span>`;
      } else {
        badgeHtml = `<span class="status-badge badge-eol">支援 · 停止維護</span>`;
      }

      const ceilingTag = isMaxCeiling ? `<span class="ceiling-tag">★ 最高支援</span>` : "";

      const item = document.createElement("div");
      item.className = `version-item ${isCurrentSelected ? "selected-ver" : ""} ${isMaxCeiling ? "max-ceiling-ver" : ""}`;
      item.addEventListener("click", () => selectSpecificVersion(v.major));
      item.innerHTML = `
        <div class="ver-left">
          <span class="ver-name">${v.name}</span>
          <span class="ver-latest-tag">v${v.latest}</span>
          ${ceilingTag}
        </div>
        ${badgeHtml}
      `;
      deviceVersionList.appendChild(item);
    });

  // 3. 右欄：全機型「最高支援 OS」一覽
  const kw = quickSearchInput.value.trim().toLowerCase();
  const visibleDevices = catData.devices.filter((d) => {
    if (!kw) return true;
    const hay = `${d.name} ${d.chip} ${d.year} ${d.note || ""} ${catData.osLabel}`;
    return fuzzyMatchQuery(hay, kw);
  });
  const compatCount = visibleDevices.filter((d) => isVersionSupportedByDevice(d, selectedVer.major)).length;

  rightSubcardTitle.textContent = "各機型最高支援 OS 一覽";
  rightSubcardBadge.textContent = `${selectedVer.name} 相容 ${compatCount}/${visibleDevices.length} 款`;

  osSupportedDevicesList.innerHTML = "";

  const orderedVisible = getOrderedDevices(currentCategory, visibleDevices);
  let lastGroup = null;

  orderedVisible.forEach((d) => {
    if (currentCategory === "watch") {
      const { group } = getWatchGroupAndGen(d);
      if (group !== lastGroup) {
        lastGroup = group;
        const groupCount = orderedVisible.filter((item) => getWatchGroupAndGen(item).group === group).length;
        const headerEl = document.createElement("div");
        headerEl.className = "device-group-header";
        headerEl.innerHTML = `<span>${group}</span><span>依代數排列 (${groupCount} 款)</span>`;
        osSupportedDevicesList.appendChild(headerEl);
      }
    }

    const isCurrentDev = d.id === selectedDev.id;
    const isCompatWithSelected = isVersionSupportedByDevice(d, selectedVer.major);
    const isLatestMax = d.maxOS >= highestCatMajor;

    const chip = document.createElement("div");
    chip.className = `device-chip ${isCurrentDev ? "active-device" : ""}`;
    chip.addEventListener("click", () => selectSpecificDevice(d.id));

    const compatDot = isCompatWithSelected
      ? `<span class="status-badge badge-supported">相容 ${selectedVer.major}</span>`
      : `<span class="status-badge badge-incompatible">不支援 ${selectedVer.major}</span>`;

    chip.innerHTML = `
      <div class="dev-left">
        <div class="dev-title">
          <span>${d.name}</span>
        </div>
        <div class="dev-sub">${d.chip} · ${d.year} 年 · 出廠 ${catData.osLabel} ${d.minOS}</div>
      </div>
      <div class="dev-right">
        ${compatDot}
        <span class="max-os-pill ${isLatestMax ? "is-latest" : "is-capped"}">最高 ${catData.osLabel} ${d.maxOS}</span>
      </div>
    `;
    osSupportedDevicesList.appendChild(chip);
  });
}

// --- 線上同步 endoflife.date API ---
async function syncLiveOSData() {
  syncDot.classList.add("syncing");
  syncStatusText.textContent = "正在連線 endoflife.date 同步最新 OS 版本...";
  btnLiveSync.disabled = true;

  const endpoints = [
    { cat: "iphone", slug: "ios" },
    { cat: "ipad", slug: "ipados" },
    { cat: "mac", slug: "macos" },
    { cat: "watch", slug: "watchos" }
  ];

  let updatedCount = 0;

  try {
    await Promise.all(
      endpoints.map(async (ep) => {
        const res = await fetch(`https://endoflife.date/api/${ep.slug}.json`, { cache: "no-store" });
        if (!res.ok) return;
        const cycles = await res.json();
        if (!Array.isArray(cycles)) return;

        const catVersions = osDB[ep.cat].versions;
        cycles.forEach((c) => {
          const majorNum = parseInt(String(c.cycle).split(".")[0], 10);
          if (isNaN(majorNum)) return;

          const existing = catVersions.find((v) => v.major === majorNum);
          if (existing) {
            if (c.latest) existing.latest = c.latest;
            if (c.latestReleaseDate) existing.released = c.latestReleaseDate;
            existing.activeSupport = c.support === true || (typeof c.support === "string" && new Date(c.support) > new Date());
            existing.securitySupport = c.eol === false || (typeof c.eol === "string" && new Date(c.eol) > new Date());
            updatedCount++;
          } else if (majorNum >= 15) {
            const label = c.codename ? `${osDB[ep.cat].osLabel} ${majorNum} ${c.codename}` : `${osDB[ep.cat].osLabel} ${majorNum}`;
            catVersions.push({
              major: majorNum,
              name: label,
              latest: c.latest || `${majorNum}.0`,
              released: c.latestReleaseDate || c.releaseDate || "--",
              activeSupport: c.support === true,
              securitySupport: c.eol === false,
              note: "由線上 API 自動同步之系統版本"
            });
            updatedCount++;
          }
        });
      })
    );

    saveOSDatabase();
    populateSelectors(quickSearchInput.value);
    renderOSCompatibilityView();

    const nowStr = new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    syncStatusText.textContent = `已連線同步最新版本 (${nowStr})`;
    showToast(`已成功從線上同步 ${updatedCount} 筆最新 OS 版本資訊`);
  } catch (err) {
    const nowStr = new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit" });
    syncStatusText.textContent = `離線快取模式 (基準日：2026-10-27 · ${nowStr} 檢測)`;
    showToast("目前處於離線或防火牆環境，已載入內建最新基準資料庫");
  } finally {
    syncDot.classList.remove("syncing");
    btnLiveSync.disabled = false;
  }
}

// --- 自訂資料庫新增 / 維護 Modal 函式 ---
function openCustomModal() {
  modalCategory.value = currentCategory;
  customDataModal.classList.add("open");
  syncBodyScrollLock();
}

function closeCustomModal() {
  customDataModal.classList.remove("open");
  syncBodyScrollLock();
}

function toggleModalFields() {
  const isDev = modalRecordType.value === "device";

  deviceFieldIds.forEach((id) => {
    document.getElementById(id).classList.toggle("is-hidden", !isDev);
  });

  osFieldIds.forEach((id) => {
    document.getElementById(id).classList.toggle("is-hidden", isDev);
  });
}

function saveCustomRecord() {
  const type = modalRecordType.value;
  const cat = modalCategory.value;
  const catData = osDB[cat];

  if (type === "device") {
    const name = inputDevName.value.trim();
    const year = parseInt(inputDevYear.value, 10) || 2026;
    const chip = inputDevChip.value.trim() || "Apple Silicon";
    const minOS = parseInt(inputDevMinOS.value, 10) || 18;
    const maxOS = parseInt(inputDevMaxOS.value, 10) || 27;
    const note = inputDevNote.value.trim() || "自訂新增或維護之機型";

    if (!name) {
      showToast("請輸入機型名稱");
      return;
    }

    const existing = catData.devices.find((d) => d.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      existing.year = year;
      existing.chip = chip;
      existing.minOS = minOS;
      existing.maxOS = maxOS;
      existing.note = note;
    } else {
      catData.devices.unshift({
        id: "custom-" + Date.now(),
        name,
        year,
        chip,
        minOS,
        maxOS,
        ai: true,
        note
      });
    }
    showToast(`已儲存機型：${name}`);
  } else {
    const major = parseInt(inputOSMajor.value, 10);
    const name = inputOSName.value.trim() || `${catData.osLabel} ${major}`;
    const latest = inputOSLatest.value.trim() || `${major}.0`;
    const released = inputOSDate.value.trim() || formatDate(new Date());
    const note = inputOSNote.value.trim() || "自訂維護之系統版本";

    if (isNaN(major)) {
      showToast("請輸入有效的 OS 主版號數字");
      return;
    }

    const existing = catData.versions.find((v) => v.major === major);
    if (existing) {
      existing.name = name;
      existing.latest = latest;
      existing.released = released;
      existing.note = note;
    } else {
      catData.versions.unshift({
        major,
        name,
        latest,
        released,
        activeSupport: true,
        securitySupport: true,
        note
      });
    }
    showToast(`已儲存系統版本：${name} (${latest})`);
  }

  saveOSDatabase();
  closeCustomModal();
  switchOSCategory(cat);
}

function resetCustomDatabase() {
  safeRemoveStorage("apple_os_compat_db_v2");
  osDB = JSON.parse(JSON.stringify(DEFAULT_OS_DB));
  closeCustomModal();
  populateSelectors("");
  renderOSCompatibilityView();
  showToast("已還原為系統預設資料庫");
}


/* ==========================================================================
   3. 事件監聽器綁定 (Event Listeners)
   ========================================================================== */

// 深淺色模式切換按鈕
themeToggleBtn.addEventListener("click", toggleTheme);

// 民國輸入 -> 連動西元
rocYear.addEventListener("input", () => {
  const v = parseInt(rocYear.value, 10);
  adYear.value = isNaN(v) ? "" : v + 1911;
  updateOutputs();
});
rocMonth.addEventListener("input", () => {
  adMonth.value = rocMonth.value;
  updateOutputs();
});
rocDay.addEventListener("input", () => {
  adDay.value = rocDay.value;
  updateOutputs();
});

// 西元輸入 -> 連動民國
adYear.addEventListener("input", () => {
  const v = parseInt(adYear.value, 10);
  rocYear.value = isNaN(v) ? "" : v - 1911;
  updateOutputs();
});
adMonth.addEventListener("input", () => {
  rocMonth.value = adMonth.value;
  updateOutputs();
});
adDay.addEventListener("input", () => {
  rocDay.value = adDay.value;
  updateOutputs();
});

// 日期輸入快捷操作：輸入滿位自動跳下一格、按 Enter 直接套用為基準取件日
function bindAutoAdvance(inputEl, maxLen, nextEl) {
  inputEl.addEventListener("input", () => {
    const val = String(inputEl.value || "").replace(/\D/g, "");
    if (val.length >= maxLen && nextEl) {
      nextEl.focus();
      nextEl.select();
    }
  });
}

bindAutoAdvance(rocYear, 3, rocMonth);
bindAutoAdvance(rocMonth, 2, rocDay);
bindAutoAdvance(adYear, 4, adMonth);
bindAutoAdvance(adMonth, 2, adDay);

[rocYear, rocMonth, rocDay, adYear, adMonth, adDay].forEach((el) => {
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applyConverterDateToRight();
    }
  });
});

// 日期換算面板按鈕與保固日期選擇器
btnApplyConverterDate.addEventListener("click", applyConverterDateToRight);
btnResetConverterToday.addEventListener("click", setConverterToToday);
btnWarrantyToday.addEventListener("click", pickWarrantyToday);
picker.addEventListener("change", (e) => {
  if (e.target.value) updateTable(e.target.value);
});

// OS 相容性與版本查詢中心事件
btnLiveSync.addEventListener("click", syncLiveOSData);
btnOpenCustomModal.addEventListener("click", openCustomModal);

osCategoryTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.getAttribute("data-cat");
    if (cat) switchOSCategory(cat);
  });
});

deviceSelect.addEventListener("change", onDeviceOrOSChange);
osVersionSelect.addEventListener("change", onDeviceOrOSChange);
quickSearchInput.addEventListener("input", onQuickSearch);
btnClearQuickSearch.addEventListener("click", clearQuickSearch);

// Modal 視窗內控制項事件
btnCloseModalTop.addEventListener("click", closeCustomModal);
btnCancelModal.addEventListener("click", closeCustomModal);
customDataModal.addEventListener("click", (e) => { if (e.target === customDataModal) closeCustomModal(); });
modalRecordType.addEventListener("change", toggleModalFields);
btnResetCustomDB.addEventListener("click", resetCustomDatabase);
btnSaveCustomRecord.addEventListener("click", saveCustomRecord);


/* ==========================================================================
   4. 初始化執行 (Initialization)
   ========================================================================== */
osDB = loadOSDatabase();
initTheme();
setConverterToToday();
pickWarrantyToday();
populateSelectors("");
renderOSCompatibilityView();



/* ==========================================================================
   5. Apple Pencil 雙向相容性查詢邏輯 (Pencil Compatibility)
   ========================================================================== */

// 內部資料庫：Pencil 與 iPad 對應表
const PENCIL_DB = [
  { id: "p1", name: "Apple Pencil (第 1 代)", note: "Lightning 接頭 (iPad 第10代需搭配 USB-C 對 Apple Pencil 轉接器)" },
  { id: "p2", name: "Apple Pencil (第 2 代)", note: "磁吸無線配對與充電" },
  { id: "pusbc", name: "Apple Pencil (USB-C)", note: "滑動式 USB-C 埠，無壓力感應" },
  { id: "ppro", name: "Apple Pencil Pro", note: "支援雙指按壓、觸覺回饋、側轉與遺失尋找" }
];

const IPAD_PENCIL_MAP = [
  // Pro 系列
  { id: "ipad-pro-m5-13", name: "iPad Pro 13 吋 (M5)", group: "iPad Pro", pencils: ["ppro", "pusbc"] },
  { id: "ipad-pro-m5-11", name: "iPad Pro 11 吋 (M5)", group: "iPad Pro", pencils: ["ppro", "pusbc"] },
  { id: "ipad-pro-m4-13", name: "iPad Pro 13 吋 (M4)", group: "iPad Pro", pencils: ["ppro", "pusbc"] },
  { id: "ipad-pro-m4-11", name: "iPad Pro 11 吋 (M4)", group: "iPad Pro", pencils: ["ppro", "pusbc"] },
  { id: "ipad-pro-129-6", name: "iPad Pro 12.9 吋 (第 6 代, M2)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-129-5", name: "iPad Pro 12.9 吋 (第 5 代, M1)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-129-4", name: "iPad Pro 12.9 吋 (第 4 代)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-129-3", name: "iPad Pro 12.9 吋 (第 3 代)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-129-2", name: "iPad Pro 12.9 吋 (第 2 代)", group: "iPad Pro", pencils: ["p1"] },
  { id: "ipad-pro-129-1", name: "iPad Pro 12.9 吋 (第 1 代)", group: "iPad Pro", pencils: ["p1"] },
  { id: "ipad-pro-11-4", name: "iPad Pro 11 吋 (第 4 代, M2)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-11-3", name: "iPad Pro 11 吋 (第 3 代, M1)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-11-2", name: "iPad Pro 11 吋 (第 2 代)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-11-1", name: "iPad Pro 11 吋 (第 1 代)", group: "iPad Pro", pencils: ["p2", "pusbc"] },
  { id: "ipad-pro-105", name: "iPad Pro 10.5 吋", group: "iPad Pro", pencils: ["p1"] },
  { id: "ipad-pro-97", name: "iPad Pro 9.7 吋", group: "iPad Pro", pencils: ["p1"] },
  // Air 系列
  { id: "ipad-air-m4-13", name: "iPad Air 13 吋 (M4)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-m4-11", name: "iPad Air 11 吋 (M4)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-m3-13", name: "iPad Air 13 吋 (M3)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-m3-11", name: "iPad Air 11 吋 (M3)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-m2-13", name: "iPad Air 13 吋 (M2)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-m2-11", name: "iPad Air 11 吋 (M2)", group: "iPad Air", pencils: ["ppro", "pusbc"] },
  { id: "ipad-air-5", name: "iPad Air (第 5 代, M1)", group: "iPad Air", pencils: ["p2", "pusbc"] },
  { id: "ipad-air-4", name: "iPad Air (第 4 代)", group: "iPad Air", pencils: ["p2", "pusbc"] },
  { id: "ipad-air-3", name: "iPad Air (第 3 代)", group: "iPad Air", pencils: ["p1"] },
  // mini 系列
  { id: "ipad-mini-a20", name: "iPad mini (A20 Pro)", group: "iPad mini", pencils: ["ppro", "pusbc"] },
  { id: "ipad-mini-a17", name: "iPad mini (A17 Pro)", group: "iPad mini", pencils: ["ppro", "pusbc"] },
  { id: "ipad-mini-6", name: "iPad mini (第 6 代)", group: "iPad mini", pencils: ["p2", "pusbc"] },
  { id: "ipad-mini-5", name: "iPad mini (第 5 代)", group: "iPad mini", pencils: ["p1"] },
  // 基礎款 iPad
  { id: "ipad-a16", name: "iPad (A16, 第 11 代)", group: "iPad", pencils: ["p1", "pusbc"] },
  { id: "ipad-10", name: "iPad (第 10 代)", group: "iPad", pencils: ["p1", "pusbc"] },
  { id: "ipad-9", name: "iPad (第 9 代)", group: "iPad", pencils: ["p1"] },
  { id: "ipad-8", name: "iPad (第 8 代)", group: "iPad", pencils: ["p1"] },
  { id: "ipad-7", name: "iPad (第 7 代)", group: "iPad", pencils: ["p1"] },
  { id: "ipad-6", name: "iPad (第 6 代)", group: "iPad", pencils: ["p1"] }
];

const pencilModeTabs = document.querySelectorAll("#pencilModeTabs .os-tab-btn");
const pencilMainSelect = document.getElementById("pencilMainSelect");
const pencilSelectLabel = document.getElementById("pencilSelectLabel");
const pencilResultTitle = document.getElementById("pencilResultTitle");
const pencilResultBadge = document.getElementById("pencilResultBadge");
const pencilResultList = document.getElementById("pencilResultList");

let currentPencilMode = "ipad2pencil";

function initPencilModule() {
  pencilModeTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      currentPencilMode = btn.getAttribute("data-pmode");
      pencilModeTabs.forEach(b => b.classList.toggle("active", b === btn));
      renderPencilSelect();
    });
  });
  
  pencilMainSelect.addEventListener("change", renderPencilResult);
  renderPencilSelect();
}

function renderPencilSelect() {
  pencilMainSelect.innerHTML = "";
  
  if (currentPencilMode === "ipad2pencil") {
    pencilSelectLabel.textContent = "選擇 iPad 機型";
    
    const groups = ["iPad Pro", "iPad Air", "iPad mini", "iPad"];
    groups.forEach(g => {
      const optgroup = document.createElement("optgroup");
      optgroup.label = g;
      IPAD_PENCIL_MAP.filter(i => i.group === g).forEach(ipad => {
        const opt = document.createElement("option");
        opt.value = ipad.id;
        opt.textContent = ipad.name;
        optgroup.appendChild(opt);
      });
      pencilMainSelect.appendChild(optgroup);
    });
  } else {
    pencilSelectLabel.textContent = "選擇 Apple Pencil 款式";
    
    PENCIL_DB.forEach(pencil => {
      const opt = document.createElement("option");
      opt.value = pencil.id;
      opt.textContent = pencil.name;
      pencilMainSelect.appendChild(opt);
    });
  }
  
  renderPencilResult();
}

function renderPencilResult() {
  pencilResultList.innerHTML = "";
  const selectedId = pencilMainSelect.value;
  
  if (currentPencilMode === "ipad2pencil") {
    const selectedIPad = IPAD_PENCIL_MAP.find(i => i.id === selectedId);
    pencilResultTitle.textContent = `${selectedIPad.name} 支援的 Pencil`;
    pencilResultBadge.textContent = `${selectedIPad.pencils.length} 款`;
    
    selectedIPad.pencils.forEach(pId => {
      const pencil = PENCIL_DB.find(p => p.id === pId);
      const chip = document.createElement("div");
      chip.className = "device-chip";
      chip.innerHTML = `
        <div class="dev-left">
          <div class="dev-title">${pencil.name}</div>
          <div class="dev-sub">${pencil.note}</div>
        </div>
        <div class="dev-right">
          <span class="status-badge badge-supported">相容支援</span>
        </div>
      `;
      pencilResultList.appendChild(chip);
    });
    
  } else {
    const selectedPencil = PENCIL_DB.find(p => p.id === selectedId);
    const compatIPads = IPAD_PENCIL_MAP.filter(ipad => ipad.pencils.includes(selectedId));
    
    pencilResultTitle.textContent = `${selectedPencil.name} 支援的 iPad`;
    pencilResultBadge.textContent = `相容 ${compatIPads.length} 款`;
    
    let lastGroup = "";
    compatIPads.forEach(ipad => {
      if (ipad.group !== lastGroup) {
        lastGroup = ipad.group;
        const header = document.createElement("div");
        header.className = "device-group-header";
        header.innerHTML = `<span>${ipad.group} 系列</span>`;
        pencilResultList.appendChild(header);
      }
      
      const chip = document.createElement("div");
      chip.className = "device-chip";
      
      let extraNote = "";
      if (selectedId === "p1" && (ipad.id === "ipad-10" || ipad.id === "ipad-a16")) {
        extraNote = `<span class="status-badge badge-security">需轉接器</span>`;
      } else {
        extraNote = `<span class="status-badge badge-supported">原生相容</span>`;
      }

      chip.innerHTML = `
        <div class="dev-left">
          <div class="dev-title">${ipad.name}</div>
        </div>
        <div class="dev-right">${extraNote}</div>
      `;
      pencilResultList.appendChild(chip);
    });
  }
}

initPencilModule();


/* ==========================================================================
   6. Apple 台灣官網新品售價與同步中心 (Apple Taiwan Official Pricing & Sync)
   ========================================================================== */

const PRICE_STORAGE_KEY = "apple_tw_official_prices_v1";
const PRICE_SYNC_URL_KEY = "apple_tw_price_sync_url_v1";
const DEFAULT_CRAWLER_JSON_URL = "./data/prices.json";

const OFFICIAL_CATEGORY_URLS = {
  iphone: "https://www.apple.com/tw/shop/buy-iphone",
  ipad: "https://www.apple.com/tw/shop/buy-ipad",
  mac: "https://www.apple.com/tw/shop/buy-mac",
  watch: "https://www.apple.com/tw/shop/buy-watch",
  accessories: "https://www.apple.com/tw/apple-pencil/"
};

// 內建 2026 Apple 台灣官網新品基準售價資料庫 (NT$)
const DEFAULT_PRICE_DB = {
  lastSynced: "2026-11 基準庫",
  items: [
    // --- iPhone ---
    {
      id: "pr-ip-duo",
      category: "iphone",
      name: "iPhone Duo",
      spec: "A20 Pro · 7.6 吋可摺疊螢幕",
      startPrice: 74900,
      variants: [
        { label: "標準起售價", price: "NT$74,900 起" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone",
      matchKeyword: "iPhone Duo"
    },
    {
      id: "pr-ip-18pm",
      category: "iphone",
      name: "iPhone 18 Pro Max",
      spec: "A20 Pro · 6.9 吋超 Retina XDR",
      startPrice: 49900,
      variants: [
        { label: "256GB", price: "NT$49,900" },
        { label: "512GB", price: "NT$56,900" },
        { label: "1TB", price: "NT$71,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone/iphone-18-pro",
      matchKeyword: "iPhone 18 Pro Max"
    },
    {
      id: "pr-ip-18p",
      category: "iphone",
      name: "iPhone 18 Pro",
      spec: "A20 Pro · 6.3 吋超 Retina XDR",
      startPrice: 44900,
      variants: [
        { label: "256GB", price: "NT$44,900" },
        { label: "512GB", price: "NT$51,900" },
        { label: "1TB", price: "NT$66,900" },
        { label: "2TB", price: "NT$88,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone/iphone-18-pro",
      matchKeyword: "iPhone 18 Pro"
    },
    {
      id: "pr-ip-air",
      category: "iphone",
      name: "iPhone Air",
      spec: "A19 · 6.5 吋超薄鈦金屬邊框",
      startPrice: 39900,
      variants: [
        { label: "256GB", price: "NT$39,900" },
        { label: "512GB", price: "NT$46,900" },
        { label: "1TB", price: "NT$61,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone",
      matchKeyword: "iPhone Air"
    },
    {
      id: "pr-ip-17",
      category: "iphone",
      name: "iPhone 17",
      spec: "A19 · Apple Intelligence",
      startPrice: 32900,
      variants: [
        { label: "256GB", price: "NT$32,900" },
        { label: "512GB", price: "NT$39,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone",
      matchKeyword: "iPhone 17"
    },
    {
      id: "pr-ip-17e",
      category: "iphone",
      name: "iPhone 17e",
      spec: "A19 · 入門款 Apple Intelligence",
      startPrice: 25900,
      variants: [
        { label: "256GB", price: "NT$25,900" },
        { label: "512GB", price: "NT$32,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone",
      matchKeyword: "iPhone 17e"
    },
    {
      id: "pr-ip-16",
      category: "iphone",
      name: "iPhone 16",
      spec: "A18 · 6.1 吋",
      startPrice: 29900,
      variants: [
        { label: "128GB", price: "NT$29,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-iphone",
      matchKeyword: "iPhone 16"
    },

    // --- iPad ---
    {
      id: "pr-ipad-pro",
      category: "ipad",
      name: "iPad Pro (M5)",
      spec: "Apple M5 · 11 吋 / 13 吋 OLED",
      startPrice: 39900,
      variants: [
        { label: "11 吋 Wi-Fi 起", price: "NT$39,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-ipad/ipad-pro",
      matchKeyword: "iPad Pro"
    },
    {
      id: "pr-ipad-air",
      category: "ipad",
      name: "iPad Air (M4)",
      spec: "Apple M4 · 11 吋 / 13 吋 Liquid Retina",
      startPrice: 24900,
      variants: [
        { label: "11 吋 Wi-Fi (128GB)", price: "NT$24,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-ipad/ipad-air",
      matchKeyword: "iPad Air"
    },
    {
      id: "pr-ipad-mini8",
      category: "ipad",
      name: "iPad mini (A20 Pro)",
      spec: "A20 Pro · 8.3 吋 · 支援 Apple Pencil Pro",
      startPrice: 22900,
      variants: [
        { label: "Wi-Fi 起", price: "NT$22,900" },
        { label: "Wi-Fi + 行動網路起", price: "NT$27,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-ipad/ipad-mini",
      matchKeyword: "iPad mini"
    },
    {
      id: "pr-ipad-a16",
      category: "ipad",
      name: "iPad (A16, 第 11 代)",
      spec: "A16 晶片 · 11 吋 · 128GB 起",
      startPrice: 14900,
      variants: [
        { label: "128GB Wi-Fi", price: "NT$14,900" },
        { label: "128GB Wi-Fi + 行動網路", price: "NT$19,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-ipad/ipad",
      matchKeyword: "iPad"
    },

    // --- Mac ---
    {
      id: "pr-mac-neo",
      category: "mac",
      name: "MacBook Neo (13 吋)",
      spec: "A18 Pro · 8GB / 256GB 起",
      startPrice: 22900,
      variants: [
        { label: "13 吋入門款起", price: "NT$22,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac",
      matchKeyword: "MacBook Neo"
    },
    {
      id: "pr-mba-13",
      category: "mac",
      name: "MacBook Air 13 吋 (M5)",
      spec: "Apple M5 · 最長 18 小時續航",
      startPrice: 42900,
      variants: [
        { label: "13 吋標準配置起", price: "NT$42,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac/macbook-air",
      matchKeyword: "MacBook Air"
    },
    {
      id: "pr-mba-15",
      category: "mac",
      name: "MacBook Air 15 吋 (M5)",
      spec: "Apple M5 · 15.3 吋 Liquid Retina",
      startPrice: 49900,
      variants: [
        { label: "15 吋標準配置起", price: "NT$49,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac/macbook-air",
      matchKeyword: "MacBook Air 15"
    },
    {
      id: "pr-mbp-14",
      category: "mac",
      name: "MacBook Pro 14 吋 (M6)",
      spec: "Apple M6 · Liquid Retina XDR",
      startPrice: 64900,
      variants: [
        { label: "一般官網價起", price: "NT$64,900" },
        { label: "教育優惠價起", price: "NT$61,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac/macbook-pro",
      matchKeyword: "MacBook Pro"
    },
    {
      id: "pr-imac-m6",
      category: "mac",
      name: "iMac 24 吋 (M6)",
      spec: "Apple M6 · 4.5K Retina 顯示器",
      startPrice: 49900,
      variants: [
        { label: "10 核心 GPU 版起", price: "NT$49,900" },
        { label: "12 核心 GPU 版起", price: "NT$57,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac/imac",
      matchKeyword: "iMac"
    },
    {
      id: "pr-mac-mini",
      category: "mac",
      name: "Mac mini (M6)",
      spec: "Apple M6 · 精巧桌機",
      startPrice: 29900,
      variants: [
        { label: "標準配置起", price: "NT$29,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-mac/mac-mini",
      matchKeyword: "Mac mini"
    },

    // --- Apple Watch ---
    {
      id: "pr-aw-s12",
      category: "watch",
      name: "Apple Watch Series 12",
      spec: "S12 SiP · 42mm / 46mm",
      startPrice: 13900,
      variants: [
        { label: "42mm GPS 鋁金屬起", price: "NT$13,900" },
        { label: "42mm / 46mm LTE 鈦金屬起", price: "NT$26,400" }
      ],
      url: "https://www.apple.com/tw/shop/buy-watch/apple-watch",
      matchKeyword: "Apple Watch Series 12"
    },
    {
      id: "pr-aw-se3",
      category: "watch",
      name: "Apple Watch SE (第 3 代)",
      spec: "S10 SiP · 40mm / 44mm",
      startPrice: 7900,
      variants: [
        { label: "40mm GPS 起", price: "NT$7,900" },
        { label: "44mm GPS 起", price: "NT$8,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-watch/apple-watch-se",
      matchKeyword: "Apple Watch SE"
    },
    {
      id: "pr-aw-u4",
      category: "watch",
      name: "Apple Watch Ultra 4",
      spec: "S12 SiP · 49mm 鈦金屬",
      startPrice: 25900,
      variants: [
        { label: "GPS + 行動網路起", price: "NT$25,900" }
      ],
      url: "https://www.apple.com/tw/shop/buy-watch/apple-watch-ultra",
      matchKeyword: "Apple Watch Ultra"
    },

    // --- 配件與音訊 ---
    {
      id: "pr-acc-ppro",
      category: "accessories",
      name: "Apple Pencil Pro",
      spec: "支援雙指按壓、側轉、觸覺回饋與尋找",
      startPrice: 4390,
      variants: [
        { label: "官網原價", price: "NT$4,390" },
        { label: "教育優惠價", price: "NT$4,000" }
      ],
      url: "https://www.apple.com/tw/shop/select-apple-pencil",
      matchKeyword: "Apple Pencil Pro"
    },
    {
      id: "pr-acc-p2",
      category: "accessories",
      name: "Apple Pencil (第 2 代)",
      spec: "磁吸無線配對與充電",
      startPrice: 4390,
      variants: [
        { label: "官網原價", price: "NT$4,390" },
        { label: "教育優惠價", price: "NT$4,000" }
      ],
      url: "https://www.apple.com/tw/apple-pencil/",
      matchKeyword: "第 2 代"
    },
    {
      id: "pr-acc-p1",
      category: "accessories",
      name: "Apple Pencil (第 1 代)",
      spec: "Lightning 接頭 (含 USB-C 轉接器)",
      startPrice: 3290,
      variants: [
        { label: "官網原價", price: "NT$3,290" },
        { label: "教育優惠價", price: "NT$2,920" }
      ],
      url: "https://www.apple.com/tw/apple-pencil/",
      matchKeyword: "第 1 代"
    },
    {
      id: "pr-acc-pusbc",
      category: "accessories",
      name: "Apple Pencil (USB-C)",
      spec: "滑動式 USB-C 充電與配對",
      startPrice: 2690,
      variants: [
        { label: "官網原價", price: "NT$2,690" },
        { label: "教育優惠價", price: "NT$2,340" }
      ],
      url: "https://www.apple.com/tw/apple-pencil/",
      matchKeyword: "USB-C"
    },
    {
      id: "pr-acc-ap5",
      category: "accessories",
      name: "AirPods 5",
      spec: "無線耳機",
      startPrice: 5190,
      variants: [
        { label: "標準版起", price: "NT$5,190" }
      ],
      url: "https://www.apple.com/tw/airpods/",
      matchKeyword: "AirPods 5"
    },
    {
      id: "pr-acc-app3",
      category: "accessories",
      name: "AirPods Pro 3",
      spec: "MagSafe 充電盒 (USB-C) · 主動式降噪",
      startPrice: 7490,
      variants: [
        { label: "官網售價", price: "NT$7,490" }
      ],
      url: "https://www.apple.com/tw/airpods/",
      matchKeyword: "AirPods Pro 3"
    },
    {
      id: "pr-acc-hpmini2",
      category: "accessories",
      name: "HomePod mini 2",
      spec: "智慧揚聲器",
      startPrice: 4790,
      variants: [
        { label: "官網售價", price: "NT$4,790" }
      ],
      url: "https://www.apple.com/tw/homepod-mini/",
      matchKeyword: "HomePod mini"
    },
    {
      id: "pr-acc-atv4",
      category: "accessories",
      name: "Apple TV 4K (第 4 代)",
      spec: "家庭影音串流盒",
      startPrice: 9900,
      variants: [
        { label: "官網起售價", price: "NT$9,900" }
      ],
      url: "https://www.apple.com/tw/apple-tv-4k/",
      matchKeyword: "Apple TV 4K"
    }
  ]
};

// 價格中心 DOM 元素
const priceSyncDot = document.getElementById("priceSyncDot");
const priceSyncStatusText = document.getElementById("priceSyncStatusText");
const btnSyncPrices = document.getElementById("btnSyncPrices");
const btnOpenPriceModal = document.getElementById("btnOpenPriceModal");
const priceCategoryTabs = document.querySelectorAll("#priceCategoryTabs .os-tab-btn");
const priceSearchInput = document.getElementById("priceSearchInput");
const btnClearPriceSearch = document.getElementById("btnClearPriceSearch");
const priceCountBadge = document.getElementById("priceCountBadge");
const btnOpenOfficialStore = document.getElementById("btnOpenOfficialStore");
const priceCardGrid = document.getElementById("priceCardGrid");

// 價格維護 Modal DOM 元素
const priceDataModal = document.getElementById("priceDataModal");
const priceModalTitle = document.getElementById("priceModalTitle");
const btnClosePriceModalTop = document.getElementById("btnClosePriceModalTop");
const priceModalTabs = document.querySelectorAll("#priceModalTabs .os-tab-btn");
const priceTabEdit = document.getElementById("priceTabEdit");
const priceTabSync = document.getElementById("priceTabSync");

const inputPriceId = document.getElementById("inputPriceId");
const inputPriceCat = document.getElementById("inputPriceCat");
const inputPriceStart = document.getElementById("inputPriceStart");
const inputPriceName = document.getElementById("inputPriceName");
const inputPriceSpec = document.getElementById("inputPriceSpec");
const inputPriceUrl = document.getElementById("inputPriceUrl");
const inputPriceVariants = document.getElementById("inputPriceVariants");

const btnDeletePriceItem = document.getElementById("btnDeletePriceItem");
const btnCancelPriceModal = document.getElementById("btnCancelPriceModal");
const btnSavePriceItem = document.getElementById("btnSavePriceItem");

const inputCustomSyncUrl = document.getElementById("inputCustomSyncUrl");
const textareaPriceJson = document.getElementById("textareaPriceJson");
const btnResetPriceDB = document.getElementById("btnResetPriceDB");
const btnExportPriceJson = document.getElementById("btnExportPriceJson");
const btnImportPriceJson = document.getElementById("btnImportPriceJson");
const btnSaveSyncSettings = document.getElementById("btnSaveSyncSettings");

let priceDB = null;
let currentPriceCat = "iphone";

function formatTWD(num) {
  const n = Number(num);
  if (isNaN(n)) return "NT$--";
  return `NT$${n.toLocaleString("zh-TW")}`;
}

const PRICE_DB_SCHEMA_VERSION = "0.1.0";

function loadPriceDatabase() {
  const fallback = JSON.parse(JSON.stringify(DEFAULT_PRICE_DB));
  fallback._schemaVersion = PRICE_DB_SCHEMA_VERSION;

  const saved = safeGetStorage(PRICE_STORAGE_KEY);
  if (!saved) return fallback;

  try {
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.items)) return fallback;

    // 版本號自動合併：保留使用者手動編輯售價，並自動補齊內建新商品
    if (parsed._schemaVersion !== PRICE_DB_SCHEMA_VERSION) {
      const existingIds = new Set(parsed.items.map((it) => it.id));
      const newItems = DEFAULT_PRICE_DB.items.filter((it) => !existingIds.has(it.id));
      if (newItems.length > 0) {
        parsed.items = [...JSON.parse(JSON.stringify(newItems)), ...parsed.items];
      }
      parsed._schemaVersion = PRICE_DB_SCHEMA_VERSION;
      safeSetStorage(PRICE_STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    return fallback;
  }
}

function savePriceDatabase() {
  safeSetStorage(PRICE_STORAGE_KEY, JSON.stringify(priceDB));
}

function switchPriceCategory(cat) {
  currentPriceCat = cat;
  priceCategoryTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-pcat") === cat);
  });
  if (OFFICIAL_CATEGORY_URLS[cat]) {
    btnOpenOfficialStore.href = OFFICIAL_CATEGORY_URLS[cat];
  }
  renderPriceCards();
  autoFetchCrawlerPrices();
}

function renderPriceCards() {
  const kw = priceSearchInput.value.trim().toLowerCase();
  const list = priceDB.items.filter((item) => {
    // 有輸入關鍵字時跨分類全域搜尋，否則依目前分類顯示
    if (!kw && item.category !== currentPriceCat) return false;
    if (!kw) return true;
    const variantText = (item.variants || []).map((v) => `${v.label} ${v.price}`).join(" ");
    const hay = `${item.name} ${item.spec || ""} ${CATEGORY_DISPLAY_NAMES[item.category] || ""} ${variantText} ${item.startPrice}`;
    return fuzzyMatchQuery(hay, kw);
  });

  priceCountBadge.textContent = kw
    ? `搜尋結果：共 ${list.length} 項商品`
    : `此分類共 ${list.length} 項商品`;

  priceSyncStatusText.textContent = `價格基準：${priceDB.lastSynced || "內建台灣官網基準價"}`;
  priceCardGrid.innerHTML = "";

  if (list.length === 0) {
    priceCardGrid.innerHTML = `<div class="price-empty-state">找不到符合「${kw}」的商品，請嘗試其他關鍵字或點擊右上角「維護 / 同步設定」新增商品。</div>`;
    return;
  }

  list.forEach((item) => {
    const isCompared = typeof isItemCompared === "function" && isItemCompared(item.id);
    const card = document.createElement("div");
    card.className = `price-card ${item._justSynced ? "just-synced" : ""} ${isCompared ? "is-compared" : ""}`;

    const variantsHtml = (item.variants || [])
      .map(
        (v) => `
        <div class="price-variant-row">
          <span class="price-variant-label">${v.label}</span>
          <span class="price-variant-val">${v.price}</span>
        </div>`
      )
      .join("");

    const syncTag = item._justSynced
      ? `<span class="status-badge badge-supported">已同步</span>`
      : "";

    const officialUrl = item.url || OFFICIAL_CATEGORY_URLS[item.category] || "https://www.apple.com/tw/shop";

    card.innerHTML = `
      <div class="price-card-top">
        <div class="price-card-title-group">
          <h4 class="price-card-name">${item.name} ${syncTag}</h4>
          <span class="price-card-spec">${item.spec || "Apple 台灣官網新品"}</span>
        </div>
        <div class="price-main-tag">${formatTWD(item.startPrice)} 起</div>
      </div>
      <div class="price-variant-list">
        ${variantsHtml || `<div class="price-variant-row"><span class="price-variant-label">官網起售價</span><span class="price-variant-val">${formatTWD(item.startPrice)}</span></div>`}
      </div>
      <div class="price-card-footer">
        <label class="compare-check-pill ${isCompared ? "checked" : ""}" title="勾選 2～3 款同分類機型進行並排規格比較">
          <input type="checkbox" class="compare-checkbox" data-id="${item.id}" ${isCompared ? "checked" : ""}>
          <span>${isCompared ? "已加入比較" : "加入比較"}</span>
        </label>
        <div class="price-card-actions">
          <span class="price-card-hint">詳情 ›</span>
          <button type="button" class="price-mini-btn btn-edit-price" data-id="${item.id}">編輯</button>
          <a href="${officialUrl}" target="_blank" rel="noopener noreferrer" class="price-mini-btn btn-official-link">官網 ↗</a>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openProductDetail(item.id));
    const compareLabel = card.querySelector(".compare-check-pill");
    const compareInput = card.querySelector(".compare-checkbox");
    compareLabel.addEventListener("click", (e) => e.stopPropagation());
    compareInput.addEventListener("change", (e) => {
      e.stopPropagation();
      toggleCompareItem(item.id, e.target.checked);
    });
    card.querySelector(".btn-edit-price").addEventListener("click", (e) => {
      e.stopPropagation();
      openPriceModal("edit", item.id);
    });
    card.querySelector(".btn-official-link").addEventListener("click", (e) => {
      e.stopPropagation();
    });
    priceCardGrid.appendChild(card);
  });
}

// 透過 CORS 代理抓取網頁純文字
async function fetchViaCorsProxy(targetUrl) {
  const proxies = [
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`
  ];
  for (const buildUrl of proxies) {
    try {
      const res = await fetch(buildUrl(targetUrl), { cache: "no-store" });
      if (res.ok) {
        const text = await res.text();
        if (text && text.length > 500) return text;
      }
    } catch (e) {}
  }
  return null;
}

// 從 Apple 台灣官網 HTML 中嘗試解析特定關鍵字附近的 NT$ 價格
function extractTwPriceNearKeyword(htmlText, keyword) {
  if (!htmlText || !keyword) return null;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // 尋找關鍵字後 400 字元內出現的 NT$XX,XXX
  const regex = new RegExp(`${escaped}[\\s\\S]{0,400}?NT\\$\\s*([\\d,]{4,7})`, "i");
  const match = htmlText.match(regex);
  if (match && match[1]) {
    const val = parseInt(match[1].replace(/,/g, ""), 10);
    if (!isNaN(val) && val >= 1000 && val <= 300000) return val;
  }
  return null;
}

// 自由同步官網價格主函式
function mergeIncomingPriceItems(incoming, nowStr, markSynced = true) {
  let updated = 0;
  incoming.forEach((inc) => {
    if (!inc || !inc.name || inc.startPrice == null) return;
    const existing = priceDB.items.find(
      (it) => it.id === inc.id || it.name.toLowerCase() === inc.name.toLowerCase()
    );
    if (existing) {
      existing.startPrice = Number(inc.startPrice);
      if (inc.spec) existing.spec = inc.spec;
      if (Array.isArray(inc.variants) && inc.variants.length > 0) existing.variants = inc.variants;
      if (Array.isArray(inc.customSpecs) && inc.customSpecs.length > 0) existing.customSpecs = inc.customSpecs;
      if (inc.url) existing.url = inc.url;
      existing.updatedAt = inc.updatedAt || nowStr;
      if (markSynced) existing._justSynced = true;
      updated++;
    } else {
      priceDB.items.unshift({
        id: inc.id || "pr-sync-" + Date.now() + Math.random().toString(16).slice(2, 6),
        category: inc.category || currentPriceCat,
        name: inc.name,
        spec: inc.spec || "",
        startPrice: Number(inc.startPrice),
        variants: Array.isArray(inc.variants) ? inc.variants : [],
        customSpecs: Array.isArray(inc.customSpecs) ? inc.customSpecs : [],
        url: inc.url || OFFICIAL_CATEGORY_URLS[inc.category] || "",
        matchKeyword: inc.matchKeyword || inc.name,
        updatedAt: inc.updatedAt || nowStr,
        _justSynced: markSynced
      });
      updated++;
    }
  });
  return updated;
}

// 開啟頁面時背景靜默讀取爬蟲產出的 data/prices.json
async function autoFetchCrawlerPrices() {
  if (window.location.protocol === "file:") return;
  const targetUrl = (safeGetStorage(PRICE_SYNC_URL_KEY) || DEFAULT_CRAWLER_JSON_URL).trim();
  if (!targetUrl) return;
  try {
    const res = await fetch(targetUrl, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const incoming = Array.isArray(data) ? data : data.items;
    if (!Array.isArray(incoming) || incoming.length === 0) return;

    const nowStr = new Date().toLocaleString("zh-TW", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    mergeIncomingPriceItems(incoming, nowStr, false);
    if (data && data.lastSynced) {
      priceDB.lastSynced = data.lastSynced;
    }
    savePriceDatabase();
    renderPriceCards();
    if (activeDetailItemId) {
      renderProductDetailPage(activeDetailItemId);
    }
  } catch (e) {
    // 離線或環境受限時靜默沿用 localStorage / 內建基準價
  }
}

// 自由同步官網價格主函式 (優先順序：自訂 JSON URL -> 爬蟲 ./data/prices.json -> CORS 代理備援)
async function syncOfficialPrices() {
  priceSyncDot.classList.add("syncing");
  priceSyncStatusText.textContent = "正在同步最新官網價格資料...";
  btnSyncPrices.disabled = true;

  const nowStr = new Date().toLocaleString("zh-TW", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });

  priceDB.items.forEach((it) => {
    delete it._justSynced;
  });

  const customUrl = (safeGetStorage(PRICE_SYNC_URL_KEY) || "").trim();
  const primaryJsonUrl = customUrl || DEFAULT_CRAWLER_JSON_URL;

  try {
    // 1. 優先讀取爬蟲產出的 JSON (自訂來源或 ./data/prices.json)
    if (customUrl || window.location.protocol !== "file:") {
      try {
        const res = await fetch(primaryJsonUrl, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const incoming = Array.isArray(data) ? data : data.items;
          if (Array.isArray(incoming) && incoming.length > 0) {
            const updated = mergeIncomingPriceItems(incoming, nowStr, true);
            priceDB.lastSynced = (data && data.lastSynced)
              ? data.lastSynced
              : `${customUrl ? "自訂來源" : "爬蟲資料"}已同步 (${nowStr})`;
            savePriceDatabase();
            renderPriceCards();
            if (activeDetailItemId) {
              renderProductDetailPage(activeDetailItemId);
            }
            showToast(`已成功從 ${customUrl ? "自訂來源" : "data/prices.json"} 同步 ${updated} 筆官網價格`);
            return;
          }
        } else if (customUrl) {
          throw new Error("自訂來源回應異常");
        }
      } catch (jsonErr) {
        if (customUrl) throw jsonErr;
      }
    }

    // 2. 備援模式：透過 CORS 代理向 Apple 台灣官網即時解析
    const targetUrl = OFFICIAL_CATEGORY_URLS[currentPriceCat];
    const htmlText = await fetchViaCorsProxy(targetUrl);

    if (!htmlText) {
      throw new Error("proxy_blocked");
    }

    let matchedCount = 0;
    const catItems = priceDB.items.filter((it) => it.category === currentPriceCat);

    catItems.forEach((item) => {
      const kw = item.matchKeyword || item.name.split("(")[0].trim();
      const parsedPrice = extractTwPriceNearKeyword(htmlText, kw);
      if (parsedPrice) {
        item.startPrice = parsedPrice;
        item.updatedAt = nowStr;
        item._justSynced = true;
        matchedCount++;
      }
    });

    if (matchedCount > 0) {
      priceDB.lastSynced = `官網即時同步 (${nowStr})`;
      savePriceDatabase();
      renderPriceCards();
      showToast(`已即時比對並更新 ${matchedCount} 筆台灣官網售價`);
    } else {
      priceDB.lastSynced = `已連線檢查 (${nowStr} · 維持基準價)`;
      savePriceDatabase();
      renderPriceCards();
      showToast("已連線官網，目前價格無變動（建議部署至 GitHub Pages 讀取 data/prices.json）");
    }
  } catch (err) {
    priceSyncStatusText.textContent = `離線 / 代理受限 (${priceDB.lastSynced})`;
    showToast("無法讀取同步來源，可點擊「官網 ↗」核對或透過 JSON 匯入");
  } finally {
    priceSyncDot.classList.remove("syncing");
    btnSyncPrices.disabled = false;
  }
}

// --- 價格維護與同步設定 Modal 控制 ---
function switchPriceModalTab(tabName) {
  priceModalTabs.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-pmtab") === tabName);
  });
  priceTabEdit.classList.toggle("is-hidden", tabName !== "edit");
  priceTabSync.classList.toggle("is-hidden", tabName !== "sync");
}

function openPriceModal(tab = "edit", editItemId = null) {
  switchPriceModalTab(tab);
  inputCustomSyncUrl.value = safeGetStorage(PRICE_SYNC_URL_KEY) || "";

  if (editItemId) {
    const item = priceDB.items.find((i) => i.id === editItemId);
    if (item) {
      priceModalTitle.textContent = `編輯售價：${item.name}`;
      inputPriceId.value = item.id;
      inputPriceCat.value = item.category;
      inputPriceName.value = item.name;
      inputPriceSpec.value = item.spec || "";
      inputPriceStart.value = item.startPrice;
      inputPriceUrl.value = item.url || "";
      inputPriceVariants.value = (item.variants || [])
        .map((v) => `${v.label}: ${v.price}`)
        .join("\n");
      const resolvedDetail = getProductDetailData(item);
      if (inputPriceCustomSpecs) {
        inputPriceCustomSpecs.value = (resolvedDetail.specs || [])
          .map((s) => `${s.label}: ${s.value}`)
          .join("\n");
      }
      btnDeletePriceItem.classList.remove("is-hidden");
    }
  } else {
    priceModalTitle.textContent = "維護新品售價與同步設定";
    inputPriceId.value = "";
    inputPriceCat.value = currentPriceCat;
    inputPriceName.value = "";
    inputPriceSpec.value = "";
    inputPriceStart.value = "";
    inputPriceUrl.value = OFFICIAL_CATEGORY_URLS[currentPriceCat] || "";
    inputPriceVariants.value = "";
    if (inputPriceCustomSpecs) inputPriceCustomSpecs.value = "";
    btnDeletePriceItem.classList.add("is-hidden");
  }

  priceDataModal.classList.add("open");
  syncBodyScrollLock();
}

function closePriceModal() {
  priceDataModal.classList.remove("open");
  syncBodyScrollLock();
}

function savePriceItem() {
  const id = inputPriceId.value.trim();
  const category = inputPriceCat.value;
  const name = inputPriceName.value.trim();
  const spec = inputPriceSpec.value.trim();
  const startPrice = parseInt(inputPriceStart.value, 10);
  const url = inputPriceUrl.value.trim() || OFFICIAL_CATEGORY_URLS[category];

  if (!name || isNaN(startPrice)) {
    showToast("請輸入商品名稱與有效的起售價數字");
    return;
  }

  const variants = inputPriceVariants.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":") !== -1 ? line.indexOf(":") : line.indexOf("：");
      if (idx === -1) return { label: "規格", price: line };
      return {
        label: line.slice(0, idx).trim(),
        price: line.slice(idx + 1).trim()
      };
    });

  const nowStr = new Date().toLocaleDateString("zh-TW");

  const parsedCustomSpecs = inputPriceCustomSpecs
    ? inputPriceCustomSpecs.value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const idx = line.indexOf(":") !== -1 ? line.indexOf(":") : line.indexOf("：");
          if (idx === -1) return { label: "規格說明", value: line };
          return {
            label: line.slice(0, idx).trim(),
            value: line.slice(idx + 1).trim()
          };
        })
    : [];

  if (id) {
    const existing = priceDB.items.find((i) => i.id === id);
    if (existing) {
      existing.category = category;
      existing.name = name;
      existing.spec = spec;
      existing.startPrice = startPrice;
      existing.url = url;
      existing.variants = variants;
      existing.customSpecs = parsedCustomSpecs;
      existing.updatedAt = nowStr;
    }
    showToast(`已更新售價與規格：${name}`);
  } else {
    priceDB.items.unshift({
      id: "pr-custom-" + Date.now(),
      category,
      name,
      spec,
      startPrice,
      variants,
      customSpecs: parsedCustomSpecs,
      url,
      matchKeyword: name,
      updatedAt: nowStr
    });
    showToast(`已新增商品：${name}`);
  }

  priceDB.lastSynced = `手動維護 (${nowStr})`;
  savePriceDatabase();
  closePriceModal();
  switchPriceCategory(category);
  if (activeDetailItemId && activeDetailItemId === id) {
    renderProductDetailPage(activeDetailItemId);
  }
}

function deletePriceItem() {
  const id = inputPriceId.value.trim();
  if (!id) return;
  priceDB.items = priceDB.items.filter((i) => i.id !== id);
  savePriceDatabase();
  closePriceModal();
  if (activeDetailItemId === id) {
    closeProductDetail(false);
  }
  renderPriceCards();
  showToast("已刪除該筆商品售價");
}

function exportPriceJson() {
  textareaPriceJson.value = JSON.stringify(priceDB, null, 2);
  textareaPriceJson.select();
  try {
    navigator.clipboard.writeText(textareaPriceJson.value);
    showToast("已匯出並複製 JSON 至剪貼簿");
  } catch (e) {
    showToast("已匯出 JSON 至下方文字框");
  }
}

function importPriceJson() {
  const raw = textareaPriceJson.value.trim();
  if (!raw) {
    showToast("請先貼上要匯入的 JSON 內容");
    return;
  }
  try {
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed) ? parsed : parsed.items;
    if (!Array.isArray(items)) throw new Error("格式錯誤");
    priceDB = {
      lastSynced: parsed.lastSynced || `JSON 匯入 (${new Date().toLocaleDateString("zh-TW")})`,
      items
    };
    savePriceDatabase();
    closePriceModal();
    renderPriceCards();
    showToast(`已成功匯入 ${items.length} 筆商品售價`);
  } catch (e) {
    showToast("JSON 格式無效，請確認後再試");
  }
}

function resetPriceDatabase() {
  safeRemoveStorage(PRICE_STORAGE_KEY);
  priceDB = JSON.parse(JSON.stringify(DEFAULT_PRICE_DB));
  closePriceModal();
  renderPriceCards();
  showToast("已還原為系統內建台灣官網基準售價");
}

function saveSyncSettingsAndRun() {
  const url = inputCustomSyncUrl.value.trim();
  if (url) {
    safeSetStorage(PRICE_SYNC_URL_KEY, url);
  } else {
    safeRemoveStorage(PRICE_SYNC_URL_KEY);
  }
  closePriceModal();
  syncOfficialPrices();
}

function initPricingModule() {
  priceDB = loadPriceDatabase();

  priceCategoryTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-pcat");
      if (cat) switchPriceCategory(cat);
    });
  });

  priceSearchInput.addEventListener("input", renderPriceCards);
  btnClearPriceSearch.addEventListener("click", () => {
    priceSearchInput.value = "";
    renderPriceCards();
  });

  btnSyncPrices.addEventListener("click", syncOfficialPrices);
  btnOpenPriceModal.addEventListener("click", () => openPriceModal("edit", null));
  btnClosePriceModalTop.addEventListener("click", closePriceModal);
  btnCancelPriceModal.addEventListener("click", closePriceModal);
  priceDataModal.addEventListener("click", (e) => { if (e.target === priceDataModal) closePriceModal(); });

  priceModalTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-pmtab");
      if (tab) switchPriceModalTab(tab);
    });
  });

  btnSavePriceItem.addEventListener("click", savePriceItem);
  btnDeletePriceItem.addEventListener("click", deletePriceItem);
  btnExportPriceJson.addEventListener("click", exportPriceJson);
  btnImportPriceJson.addEventListener("click", importPriceJson);
  btnResetPriceDB.addEventListener("click", resetPriceDatabase);
  btnSaveSyncSettings.addEventListener("click", saveSyncSettingsAndRun);

  renderPriceCards();
}



/* ==========================================================================
   7. 產品詳細資料頁面與規格資料庫 (Product Detail View & Specs DB)
   ========================================================================== */

const CATEGORY_DISPLAY_NAMES = {
  iphone: "iPhone",
  ipad: "iPad",
  mac: "Mac",
  watch: "Apple Watch",
  accessories: "配件與音訊"
};

const PRODUCT_DETAILS_MAP = {
  // --- iPhone ---
  "pr-ip-duo": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A20 Pro" },
      { label: "顯示器", value: "7.6 吋摺疊超 Retina XDR" },
      { label: "連接埠", value: "USB-C (USB 3 10Gb/s)" },
      { label: "作業系統", value: "出廠 iOS 27" }
    ],
    specs: [
      { label: "晶片架構", value: "A20 Pro 晶片，搭載新一代神經網路引擎，完整支援 Apple Intelligence" },
      { label: "內外顯示器", value: "展開 7.6 吋 OLED 可摺疊主螢幕 + 外側便捷顯示螢幕，支援 120Hz ProMotion" },
      { label: "相機系統", value: "4800 萬像素融合主相機系統，支援空間影片與 ProRAW 拍攝" },
      { label: "充電與連接埠", value: "USB-C (支援 USB 3 高速傳輸)、MagSafe 25W 無線充電與 Qi2" },
      { label: "無線連線", value: "5G、Wi-Fi 7、藍牙 5.4、第 2 代超寬頻晶片 (UWB)" },
      { label: "防塵防水", value: "防潑抗水設計（依原廠密封規範）" },
      { label: "預載系統", value: "iOS 27" }
    ],
    serviceNotes: [
      "摺疊螢幕結構精密，建議門市取件或新機開箱時提醒顧客搭配 AppleCare+ 保障。",
      "建議搭配 35W 或 40W 以上原廠 USB-C 電源轉接器以發揮快充效能。"
    ]
  },
  "pr-ip-18pm": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A20 Pro" },
      { label: "螢幕尺寸", value: "6.9 吋 ProMotion OLED" },
      { label: "傳輸介面", value: "USB-C (USB 3 10Gb/s)" },
      { label: "AI 支援", value: "完整 Apple Intelligence" }
    ],
    specs: [
      { label: "晶片", value: "A20 Pro 晶片（6 核心 CPU、6 核心 GPU、硬體加速光線追蹤）" },
      { label: "顯示器", value: "6.9 吋超 Retina XDR 顯示器，ProMotion 最高 120Hz、永遠顯示、動態島" },
      { label: "機身材質", value: "航太等級鈦金屬邊框、超瓷晶盾面板、霧面質感玻璃機背" },
      { label: "相機系統", value: "Pro 三鏡頭系統（48MP 主鏡頭 + 48MP 超廣角 + 潛望式望遠），支援相機控制鍵" },
      { label: "連接埠與傳輸", value: "USB-C，支援 USB 3（最高 10Gb/s）與外接 SSD ProRes 錄影" },
      { label: "充電與續航", value: "支援最高 25W MagSafe 無線充電、Qi2 與 USB-C 快速充電（30 分鐘可充達 50%）" },
      { label: "防塵防水", value: "IEC 60529 標準 IP68 等級（最深 6 公尺最長 30 分鐘）" },
      { label: "出廠系統", value: "iOS 27" }
    ],
    serviceNotes: [
      "支援 USB 3 高速傳輸需搭配支援 USB 3 / Thunderbolt 之傳輸線（盒附編織線為 USB 2 規格）。",
      "若需 25W MagSafe 無線快充，建議搭配 30W 以上原廠電源轉接器。"
    ]
  },
  "pr-ip-18p": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A20 Pro" },
      { label: "螢幕尺寸", value: "6.3 吋 ProMotion OLED" },
      { label: "容量選擇", value: "256GB / 512GB / 1TB / 2TB" },
      { label: "連接埠", value: "USB-C (USB 3 10Gb/s)" }
    ],
    specs: [
      { label: "晶片", value: "A20 Pro 晶片，完整支援裝置端 Apple Intelligence" },
      { label: "顯示器", value: "6.3 吋超 Retina XDR 顯示器，ProMotion 1-120Hz、永遠顯示、動態島" },
      { label: "機身材質", value: "鈦金屬設計、新一代超瓷晶盾面板" },
      { label: "相機系統", value: "Pro 三鏡頭系統，支援 4K 120fps 杜比視界錄影與空間音訊收音" },
      { label: "儲存容量", value: "256GB、512GB、1TB、2TB" },
      { label: "連接與無線", value: "USB-C (USB 3)、Wi-Fi 7、5G、雙 eSIM / 實體 SIM（依區域規格）" },
      { label: "防塵防水", value: "IP68 等級（最深 6 公尺最長 30 分鐘）" },
      { label: "出廠系統", value: "iOS 27" }
    ],
    serviceNotes: [
      "與 Pro Max 搭載同級 A20 Pro 晶片與相機規格，差異主要在 6.3 吋單手握持尺寸與電池續航。",
      "支援最高 2TB 大容量，適合專業攝影與 ProRes 錄影需求。"
    ]
  },
  "pr-ip-air": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A19" },
      { label: "螢幕尺寸", value: "6.5 吋超 Retina XDR" },
      { label: "機身特色", value: "超纖薄輕量化設計" },
      { label: "AI 支援", value: "支援 Apple Intelligence" }
    ],
    specs: [
      { label: "晶片", value: "A19 晶片，支援 Apple Intelligence" },
      { label: "顯示器", value: "6.5 吋 OLED 超 Retina XDR 顯示器，動態島設計" },
      { label: "機身設計", value: "超薄機身結構，兼具大螢幕與極致輕巧手感" },
      { label: "相機系統", value: "4800 萬像素融合主相機，支援 2 倍光學品質望遠裁切" },
      { label: "連接埠與充電", value: "USB-C 連接埠、MagSafe 無線充電與 Qi2" },
      { label: "防塵防水", value: "IP68 等級" },
      { label: "系統支援", value: "出廠 iOS 26，支援升級至最新 iOS 27" }
    ],
    serviceNotes: [
      "主打輕薄大螢幕體驗，推薦給重視手感重量且需要 Apple Intelligence 的客群。",
      "超薄機身建議搭配原廠或 MFi 認證保護殼以強化日常防摔保護。"
    ]
  },
  "pr-ip-17": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A19" },
      { label: "起始容量", value: "256GB 起" },
      { label: "充電介面", value: "USB-C / MagSafe" },
      { label: "系統支援", value: "iOS 26 ~ iOS 27" }
    ],
    specs: [
      { label: "晶片", value: "A19 晶片，完整支援 Apple Intelligence" },
      { label: "顯示器", value: "6.3 吋超 Retina XDR 顯示器，支援動態島" },
      { label: "相機系統", value: "雙鏡頭系統（48MP 融合主鏡頭 + 超廣角），支援微距攝影與空間照片" },
      { label: "儲存容量", value: "256GB、512GB" },
      { label: "充電與傳輸", value: "USB-C (USB 2)、MagSafe 無線充電（最高 25W）" },
      { label: "防塵防水", value: "IP68 等級（最深 6 公尺最長 30 分鐘）" },
      { label: "系統支援", value: "出廠 iOS 26，可升級至 iOS 27" }
    ],
    serviceNotes: [
      "標準款已從 256GB 起跳，日常拍照與 App 使用空間更充裕。",
      "建議搭配 20W 或 30W 原廠 USB-C 電源轉接器。"
    ]
  },
  "pr-ip-17e": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A19" },
      { label: "起始容量", value: "256GB 起" },
      { label: "定位", value: "高性價比 AI 入門首選" },
      { label: "系統支援", value: "iOS 26 ~ iOS 27" }
    ],
    specs: [
      { label: "晶片", value: "A19 晶片，支援 Apple Intelligence" },
      { label: "顯示器", value: "6.1 吋超 Retina XDR OLED 顯示器，Face ID" },
      { label: "相機系統", value: "4800 萬像素二合一融合相機系統，支援 2 倍光學品質望遠" },
      { label: "儲存容量", value: "256GB、512GB" },
      { label: "連接埠與充電", value: "USB-C 連接埠，支援快速充電與無線充電" },
      { label: "防塵防水", value: "IP68 等級" },
      { label: "系統支援", value: "出廠 iOS 26，支援升級 iOS 27" }
    ],
    serviceNotes: [
      "入手門檻最低的 A19 機型，適合長輩換機、學生或企業公務機採購。",
      "具備 Apple Intelligence 支援，長期軟體更新生命週期長。"
    ]
  },
  "pr-ip-16": {
    releaseYear: "2024 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A18" },
      { label: "螢幕尺寸", value: "6.1 吋超 Retina XDR" },
      { label: "快捷按鍵", value: "動作按鈕 + 相機控制" },
      { label: "系統支援", value: "iOS 18 ~ iOS 27" }
    ],
    specs: [
      { label: "晶片", value: "A18 晶片（6 核心 CPU、5 核心 GPU、16 核心神經網路引擎）" },
      { label: "顯示器", value: "6.1 吋 OLED 超 Retina XDR，峰值亮度最高 2000 尼特，動態島" },
      { label: "相機系統", value: "48MP Fusion 主相機 + 12MP 超廣角（支援微距），具備相機控制鍵" },
      { label: "充電與介面", value: "USB-C (USB 2)、MagSafe 最高 25W 無線充電" },
      { label: "無線連線", value: "5G、Wi-Fi 7、藍牙 5.3、第 2 代超寬頻晶片" },
      { label: "防塵防水", value: "IP68 等級（最深 6 公尺最長 30 分鐘）" },
      { label: "系統支援", value: "出廠 iOS 18，可升級至 iOS 27，支援 Apple Intelligence" }
    ],
    serviceNotes: [
      "具備動作按鈕與相機控制鍵，仍完整支援最新 iOS 27 與 Apple Intelligence。",
      "盒附 USB-C 對 USB-C 編織充電線（1 公尺），電源轉接器需另購。"
    ]
  },

  // --- iPad ---
  "pr-ipad-pro": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M5" },
      { label: "顯示器", value: "雙層串聯 OLED Ultra Retina XDR" },
      { label: "手寫筆相容", value: "Apple Pencil Pro / USB-C" },
      { label: "連接埠", value: "Thunderbolt / USB 4" }
    ],
    specs: [
      { label: "晶片", value: "Apple M5 晶片，支援硬體加速光線追蹤與 Apple Intelligence" },
      { label: "顯示器", value: "11 吋 / 13 吋 Ultra Retina XDR 雙層串聯 OLED，ProMotion 10-120Hz，1TB/2TB 可選 Nano-texture 玻璃" },
      { label: "相機與解鎖", value: "橫向 12MP 前置原深感測相機 (Face ID)、12MP 後置廣角 + 光學雷達掃描儀" },
      { label: "連接埠", value: "Thunderbolt / USB 4（最高 40Gb/s），支援外接最高 6K 60Hz 顯示器" },
      { label: "相容配件", value: "Apple Pencil Pro、Apple Pencil (USB-C)、iPad Pro 專用巧控鍵盤" },
      { label: "音訊系統", value: "四揚聲器音訊、四個錄音室等級麥克風" },
      { label: "系統支援", value: "出廠 iPadOS 26，支援升級 iPadOS 27" }
    ],
    serviceNotes: [
      "不支援 Apple Pencil 第 1 代與第 2 代，僅相容 Apple Pencil Pro 與 Apple Pencil (USB-C)。",
      "極致纖薄機身，建議搭配專屬巧控鍵盤或聰穎雙面夾。"
    ]
  },
  "pr-ipad-air": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M4" },
      { label: "螢幕尺寸", value: "11 吋 / 13 吋 Liquid Retina" },
      { label: "手寫筆相容", value: "Apple Pencil Pro / USB-C" },
      { label: "解鎖方式", value: "頂部按鈕 Touch ID" }
    ],
    specs: [
      { label: "晶片", value: "Apple M4 晶片，支援台前調度與 Apple Intelligence" },
      { label: "顯示器", value: "11 吋或 13 吋 Liquid Retina 顯示器，P3 廣色域、原彩顯示、抗反射鍍膜" },
      { label: "相機", value: "橫向 12MP Center Stage 前置相機、12MP 後置廣角相機" },
      { label: "連接埠", value: "USB-C（最高 10Gb/s），支援外接最高 6K 60Hz 顯示器" },
      { label: "相容配件", value: "Apple Pencil Pro（支援懸浮功能）、Apple Pencil (USB-C)、iPad Air 巧控鍵盤" },
      { label: "無線連線", value: "Wi-Fi 6E / Wi-Fi 7、藍牙 5.3、5G（行動網路機型採 eSIM）" },
      { label: "系統支援", value: "出廠 iPadOS 26，支援升級 iPadOS 27" }
    ],
    serviceNotes: [
      "不支援 Apple Pencil 第 2 代！門市銷售配件時務必確認顧客選購 Apple Pencil Pro 或 USB-C 款。",
      "提供 11 吋與 13 吋兩種尺寸，是學生族群與繪圖筆記最均衡的選擇。"
    ]
  },
  "pr-ipad-mini8": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A20 Pro" },
      { label: "螢幕尺寸", value: "8.3 吋 Liquid Retina" },
      { label: "手寫筆相容", value: "Apple Pencil Pro / USB-C" },
      { label: "AI 支援", value: "完整 Apple Intelligence" }
    ],
    specs: [
      { label: "晶片", value: "A20 Pro 晶片，完整支援 Apple Intelligence" },
      { label: "顯示器", value: "8.3 吋 Liquid Retina 顯示器，P3 廣色域、原彩顯示" },
      { label: "解鎖方式", value: "頂部按鈕 Touch ID" },
      { label: "連接埠", value: "USB-C（最高 10Gb/s）" },
      { label: "相容配件", value: "Apple Pencil Pro（支援懸浮功能）、Apple Pencil (USB-C)" },
      { label: "行動網路", value: "Wi-Fi + 行動網路機型支援 5G 與 eSIM" },
      { label: "出廠系統", value: "iPadOS 27" }
    ],
    serviceNotes: [
      "機身輕巧約 300 公克，適合通勤閱讀、手遊與隨身筆記。",
      "同樣僅相容 Apple Pencil Pro 與 USB-C 款，不相容舊款 Pencil 2。"
    ]
  },
  "pr-ipad-a16": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A16" },
      { label: "螢幕尺寸", value: "11 吋 Liquid Retina" },
      { label: "起始容量", value: "128GB 起" },
      { label: "手寫筆相容", value: "Pencil (USB-C) / 第 1 代*" }
    ],
    specs: [
      { label: "晶片", value: "A16 晶片（5 核心 CPU、4 核心 GPU、16 核心神經網路引擎）" },
      { label: "顯示器", value: "11 吋 Liquid Retina 顯示器，原彩顯示、500 尼特亮度" },
      { label: "起始儲存空間", value: "128GB、256GB、512GB" },
      { label: "相機與解鎖", value: "橫向 12MP Center Stage 前置相機、12MP 後置廣角、頂部 Touch ID" },
      { label: "連接埠", value: "USB-C（USB 2.0）" },
      { label: "相容配件", value: "Apple Pencil (USB-C)、Apple Pencil (第 1 代，需轉接器)、巧控鍵盤雙面夾" },
      { label: "系統支援", value: "出廠 iPadOS 18，支援升級 iPadOS 27（不支援裝置端 Apple Intelligence）" }
    ],
    serviceNotes: [
      "若搭配 Apple Pencil (第 1 代) 需使用「USB-C 對 Apple Pencil 轉接器」配對充電。",
      "若顧客以筆記為主且不需要感壓繪圖，建議直接選購 Apple Pencil (USB-C) 最方便。"
    ]
  },

  // --- Mac ---
  "pr-mac-neo": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple A18 Pro" },
      { label: "螢幕尺寸", value: "13 吋 Liquid Retina" },
      { label: "電池續航", value: "最長 16 小時" },
      { label: "定位", value: "輕巧入門款 Mac 筆電" }
    ],
    specs: [
      { label: "晶片", value: "Apple A18 Pro（6 核心 CPU、5 核心 GPU、16 核心神經網路引擎）" },
      { label: "記憶體與儲存", value: "8GB 統一記憶體、256GB SSD 起" },
      { label: "顯示器", value: "13 吋 Liquid Retina 顯示器，支援 10 億色" },
      { label: "電池續航力", value: "最長可達 16 小時無線上網與影音播放" },
      { label: "機身與重量", value: "全鋁金屬一體成形機身，極致輕便易攜" },
      { label: "系統支援", value: "macOS 26 Tahoe ~ macOS 27 Golden Gate，支援 Apple Intelligence" }
    ],
    serviceNotes: [
      "最適合文書處理、簡報、網頁瀏覽與學生入門預算客群。",
      "若顧客有重度剪輯、程式編譯或多工需求，建議引導升級至 MacBook Air M5。"
    ]
  },
  "pr-mba-13": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M5" },
      { label: "螢幕尺寸", value: "13.6 吋 Liquid Retina" },
      { label: "電池續航", value: "最長 18 小時" },
      { label: "充電介面", value: "MagSafe 3 + 雙 Thunderbolt" }
    ],
    specs: [
      { label: "晶片", value: "Apple M5 晶片，無風扇靜音設計，完整支援 Apple Intelligence" },
      { label: "顯示器", value: "13.6 吋 Liquid Retina 顯示器，500 尼特亮度、P3 廣色域、原彩顯示" },
      { label: "外接螢幕支援", value: "支援同時外接最多兩部高解析度外接顯示器（即使掀開筆電螢幕）" },
      { label: "視訊相機", value: "1200 萬像素 Center Stage 相機（支援桌上視角）" },
      { label: "連接埠", value: "MagSafe 3 充電埠、兩個 Thunderbolt / USB 4 埠、3.5mm 耳機孔" },
      { label: "電池與快充", value: "最長 18 小時續航，搭配 70W 電源轉接器支援快速充電" },
      { label: "系統支援", value: "出廠 macOS 26 Tahoe，支援升級 macOS 27 Golden Gate" }
    ],
    serviceNotes: [
      "標準盒附 30W 或 35W 雙埠電源轉接器（依配置）；若需快充可加購 70W USB-C 轉接器。",
      "支援 MagSafe 3 防絆倒磁吸充電，亦可透過任一 USB-C 埠充電。"
    ]
  },
  "pr-mba-15": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M5" },
      { label: "螢幕尺寸", value: "15.3 吋 Liquid Retina" },
      { label: "揚聲器", value: "六揚聲器 + 振動抑噪低音" },
      { label: "電池續航", value: "最長 18 小時" }
    ],
    specs: [
      { label: "晶片", value: "Apple M5 晶片，無風扇靜音散熱設計" },
      { label: "顯示器", value: "15.3 吋 Liquid Retina 顯示器，2880 x 1864 解析度、500 尼特、10 億色" },
      { label: "音訊系統", value: "六揚聲器音響系統配備振動抑噪低音揚聲器，支援空間音訊" },
      { label: "連接埠", value: "MagSafe 3、兩個 Thunderbolt / USB 4 埠、3.5mm 耳機孔" },
      { label: "視訊與麥克風", value: "1200 萬像素 Center Stage 相機、三麥克風陣列" },
      { label: "電池續航力", value: "最長可達 18 小時" },
      { label: "系統支援", value: "macOS 26 Tahoe ~ macOS 27 Golden Gate" }
    ],
    serviceNotes: [
      "大螢幕分頁多工體驗極佳，且厚度僅約 1.15 公分，兼顧視覺與便攜性。",
      "盒附 35W 雙 USB-C 埠精巧型電源轉接器，可同時幫筆電與 iPhone 充電。"
    ]
  },
  "pr-mbp-14": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M6 系列" },
      { label: "顯示器", value: "14.2 吋 Liquid Retina XDR" },
      { label: "連接埠", value: "HDMI + SDXC + Thunderbolt" },
      { label: "教育優惠", value: "NT$61,900 起" }
    ],
    specs: [
      { label: "晶片", value: "Apple M6 晶片（可選配 M6 Pro / M6 Max），主動式散熱系統" },
      { label: "顯示器", value: "14.2 吋 Liquid Retina XDR 顯示器，ProMotion 120Hz，可選配 Nano-texture 玻璃" },
      { label: "連接埠", value: "MagSafe 3、3 個 Thunderbolt 埠、HDMI 埠、SDXC 卡插槽、3.5mm 高阻抗耳機孔" },
      { label: "相機與音訊", value: "12MP Center Stage 相機、六揚聲器高傳真音響、錄音室等級三麥克風陣列" },
      { label: "電源與快充", value: "支援快速充電（搭配 96W 以上原廠 USB-C 電源轉接器）" },
      { label: "系統支援", value: "macOS 27 Golden Gate，完整支援 Apple Intelligence" }
    ],
    serviceNotes: [
      "內建 HDMI 與 SDXC 讀卡機，無需額外轉接器即可滿足攝影與簡報投影需求。",
      "大專院校學生與教職員出示資格可享教育優惠價（NT$61,900 起）。"
    ]
  },
  "pr-imac-m6": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M6" },
      { label: "顯示器", value: "24 吋 4.5K Retina" },
      { label: "配置版本", value: "10 核心 / 12 核心 GPU" },
      { label: "盒附配件", value: "同色系巧控鍵盤與滑鼠" }
    ],
    specs: [
      { label: "晶片", value: "Apple M6 晶片，提供 10 核心與 12 核心 GPU 版本" },
      { label: "顯示器", value: "24 吋 4.5K Retina 顯示器（4480 x 2520）、500 尼特、P3 廣色域，可選 Nano-texture" },
      { label: "連接埠", value: "2 個或 4 個 Thunderbolt 4 埠（依 GPU 版本）、3.5mm 耳機孔、高階版電源轉接器內建 Gigabit 乙太網路" },
      { label: "相機與音訊", value: "12MP Center Stage 相機（含桌上視角）、六揚聲器空間音訊系統" },
      { label: "隨機配件", value: "同色系 USB-C 巧控鍵盤（高階版含 Touch ID）與 USB-C 巧控滑鼠" },
      { label: "系統支援", value: "macOS 27 Golden Gate" }
    ],
    serviceNotes: [
      "門市介紹時可特別提醒：高階版除了多兩個 Thunderbolt 埠外，鍵盤直接標配 Touch ID 且電源塊內建有線網路孔。",
      "一條磁吸編織電源線即可運作，極適合櫃檯、居家書桌等重視簡潔美觀的空間。"
    ]
  },
  "pr-mac-mini": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器晶片", value: "Apple M6" },
      { label: "體積設計", value: "超精巧 12.7 cm 方形機身" },
      { label: "前置介面", value: "雙 USB-C + 3.5mm 耳機孔" },
      { label: "定位", value: "最高效能體積比桌機" }
    ],
    specs: [
      { label: "晶片", value: "Apple M6 晶片，支援 Apple Intelligence" },
      { label: "前置連接埠", value: "2 個支援 USB 3 的 USB-C 埠、3.5mm 高阻抗耳機插孔" },
      { label: "後置連接埠", value: "3 個 Thunderbolt 埠、HDMI 埠、Gigabit 乙太網路（可選配 10Gb）" },
      { label: "外接顯示器", value: "支援同時連接最多 3 部顯示器" },
      { label: "散熱架構", value: "底部進氣排氣循環散熱架構，安靜且穩定" },
      { label: "系統支援", value: "macOS 27 Golden Gate" }
    ],
    serviceNotes: [
      "不含螢幕、鍵盤與滑鼠，銷售時可主動協助顧客評估 USB-C 巧控鍵盤、滑鼠/觸控板及外接螢幕線材。",
      "前置雙 USB-C 埠讓插拔隨身碟與外接硬碟更順手。"
    ]
  },

  // --- Apple Watch ---
  "pr-aw-s12": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器", value: "S12 SiP" },
      { label: "錶殼尺寸", value: "42mm / 46mm" },
      { label: "錶殼材質", value: "鋁金屬 / 鈦金屬" },
      { label: "配對需求", value: "需 iPhone 11+ (iOS 27)" }
    ],
    specs: [
      { label: "晶片", value: "S12 SiP 雙核心處理器 + 新一代神經網路引擎與第 2 代超寬頻晶片" },
      { label: "錶殼尺寸", value: "42 公釐與 46 公釐，鋁金屬（Ion-X 玻璃）或鈦金屬（藍寶石水晶錶面）" },
      { label: "顯示器", value: "廣視角永遠顯示 Retina OLED 顯示器，峰值亮度達 2000 尼特以上" },
      { label: "健康感測器", value: "心電圖、心率、血氧、手腕體溫感測、睡眠呼吸中止通知、跌倒與車禍偵測" },
      { label: "防水等級", value: "50 公尺游泳適用防水、IP6X 防塵認證、水深計與水溫感測器" },
      { label: "充電與續航", value: "支援快速充電（約 30 分鐘可充達 80%）" },
      { label: "配對需求", value: "需搭配執行 iOS 27 之 iPhone 11 或後續機型" }
    ],
    serviceNotes: [
      "門市交機配對前請先確認顧客的 iPhone 是否已更新至 iOS 27，否則無法完成配對。",
      "42mm 與 46mm 錶帶沿用相容規格，舊款相近尺寸錶帶多可延用。"
    ]
  },
  "pr-aw-se3": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "處理器", value: "S10 SiP" },
      { label: "錶殼尺寸", value: "40mm / 44mm" },
      { label: "防水等級", value: "50 公尺游泳適用" },
      { label: "系統支援", value: "watchOS 26 ~ 27" }
    ],
    specs: [
      { label: "晶片", value: "S10 SiP 晶片，操作流暢度大幅提升" },
      { label: "錶殼尺寸", value: "40 公釐與 44 公釐，鋁金屬錶殼" },
      { label: "安全功能", value: "高/低心率通知、心律不整通知、跌倒偵測、車禍偵測、SOS 緊急服務" },
      { label: "防水等級", value: "50 公尺防水（游泳適用）" },
      { label: "電池續航", value: "正常使用最長 18 小時（低耗電模式更長）" },
      { label: "系統支援", value: "出廠 watchOS 26，支援升級至 watchOS 27" }
    ],
    serviceNotes: [
      "無心電圖 (ECG) 與血氧感測功能，但保留完整運動追蹤、跌倒與車禍偵測，適合入門與家庭共享設定。",
      "預算友善，是贈禮與首次配戴智慧手錶的高人氣款式。"
    ]
  },
  "pr-aw-u4": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "處理器", value: "S12 SiP" },
      { label: "錶殼規格", value: "49mm 航太級鈦金屬" },
      { label: "防水認證", value: "100 公尺 / EN13319 潛水" },
      { label: "連線", value: "標配 GPS + 行動網路" }
    ],
    specs: [
      { label: "晶片", value: "S12 SiP 處理器 + 精準雙頻 GPS (L1 + L5)" },
      { label: "錶殼與螢幕", value: "49 公釐鈦金屬錶殼、平整藍寶石水晶玻璃錶面、超高亮度顯示器" },
      { label: "專屬操作", value: "可自訂國際橘「動作按鈕」、86 分貝警笛" },
      { label: "防水與耐用", value: "100 公尺防水、支援最深 40 公尺休閒水肺潛水、MIL-STD 810H 軍規測試" },
      { label: "電池續航", value: "正常使用最長 36 小時，低耗電模式最長 72 小時" },
      { label: "配對需求", value: "需搭配執行 iOS 27 之 iPhone 11 或後續機型" }
    ],
    serviceNotes: [
      "全系列標配 GPS + 行動網路版本，無純 GPS 版本。",
      "專為戶外登山、馬拉松、鐵人三項與潛水愛好者設計。"
    ]
  },

  // --- Accessories ---
  "pr-acc-ppro": {
    releaseYear: "2024 年款",
    highlights: [
      { label: "配對充電", value: "磁力吸附無線配對" },
      { label: "進階手勢", value: "雙指按壓 + 側轉 + 觸覺回饋" },
      { label: "遺失協尋", value: "支援「尋找」App" },
      { label: "教育優惠", value: "NT$4,000" }
    ],
    specs: [
      { label: "特色功能", value: "雙指按壓切換工具、陀螺儀側轉控制筆刷角度、自訂觸覺回饋、點兩下切換、懸浮預覽" },
      { label: "尋找支援", value: "內建「尋找 (Find My)」功能，遺失時可定位追蹤" },
      { label: "感壓與傾斜", value: "支援像素級精準度、壓力感應與傾斜度感應" },
      { label: "配對與充電", value: "磁力吸附於相容 iPad 側邊自動配對與無線充電" },
      { label: "尺寸與重量", value: "長度 166 公釐 · 直徑 8.9 公釐 · 重量 19.15 公克" },
      { label: "相容機型", value: "iPad Pro (M4/M5)、iPad Air (M2/M3/M4)、iPad mini (A17 Pro / A20 Pro)" }
    ],
    serviceNotes: [
      "請務必確認顧客的 iPad 為 M2 Air / M4 Pro / A17 Pro mini 以上新架構，舊款 M1/M2 Pro 與 Air 4/5 無法使用！",
      "可搭配頁面上的「Apple Pencil 相容性」工具快速二次確認。"
    ]
  },
  "pr-acc-p2": {
    releaseYear: "經典現役款",
    highlights: [
      { label: "配對充電", value: "磁力吸附無線配對" },
      { label: "手勢功能", value: "點兩下切換工具" },
      { label: "感壓支援", value: "完整壓力 + 傾斜感應" },
      { label: "教育優惠", value: "NT$4,000" }
    ],
    specs: [
      { label: "特色功能", value: "霧面筆身平面側邊點兩下切換工具、支援指定機型懸浮功能" },
      { label: "感壓與傾斜", value: "像素級精準度、低延遲、壓力與傾斜度感應" },
      { label: "配對與充電", value: "磁力吸附於相容 iPad 側邊自動配對與充電" },
      { label: "尺寸與重量", value: "長度 166 公釐 · 直徑 8.9 公釐 · 重量 18.2 公克" },
      { label: "相容機型", value: "iPad Pro 12.9 吋 (第 3~6 代)、11 吋 (第 1~4 代)、iPad Air (第 4~5 代)、iPad mini (第 6 代)" }
    ],
    serviceNotes: [
      "不支援 2024 年後推出的 M2/M3/M4 Air、M4/M5 Pro 與 A17 Pro/A20 Pro mini（磁吸充電線圈位置已更改）。"
    ]
  },
  "pr-acc-p1": {
    releaseYear: "經典現役款",
    highlights: [
      { label: "配對充電", value: "Lightning 接頭" },
      { label: "感壓支援", value: "完整壓力 + 傾斜感應" },
      { label: "盒附配件", value: "含 USB-C 轉接器與備用筆尖" },
      { label: "教育優惠", value: "NT$2,920" }
    ],
    specs: [
      { label: "感壓與傾斜", value: "像素級精準度、低延遲、壓力與傾斜度感應" },
      { label: "配對與充電", value: "透過 Lightning 接頭直插配對充電；iPad 第 10/11 代需搭配 USB-C 轉接器" },
      { label: "尺寸與重量", value: "長度 175.7 公釐 · 直徑 8.9 公釐 · 重量 20.7 公克" },
      { label: "包裝內容", value: "Apple Pencil、Lightning 轉接器、備用筆尖、USB-C 對 Apple Pencil 轉接器" },
      { label: "相容機型", value: "iPad (第 6~11 代)、iPad Air (第 3 代)、iPad mini (第 5 代)、早期 iPad Pro" }
    ],
    serviceNotes: [
      "若顧客使用 iPad (第 10 代) 或 iPad (A16, 第 11 代) 並想購買感壓繪圖筆，這是唯一支援感壓的選項（配對充電需轉接器）。"
    ]
  },
  "pr-acc-pusbc": {
    releaseYear: "通用入門款",
    highlights: [
      { label: "配對充電", value: "滑蓋 USB-C 連接埠" },
      { label: "收納方式", value: "磁力吸附於 iPad 側邊" },
      { label: "注意事項", value: "無壓力感應" },
      { label: "教育優惠", value: "NT$2,340" }
    ],
    specs: [
      { label: "感應規格", value: "像素級精準度、低延遲、傾斜度感應（不支援壓力感應）" },
      { label: "配對與充電", value: "推開頂端滑蓋以 USB-C 充電線配對及充電；可磁力吸附收納於 iPad 側邊" },
      { label: "尺寸與重量", value: "長度 155 公釐 · 直徑 8.9 公釐 · 重量 20.5 公克" },
      { label: "相容機型", value: "所有配備 USB-C 連接埠之 iPad（包含 iPad 10 / A16、Air 4~M4、Pro、mini 6~A20 Pro）" }
    ],
    serviceNotes: [
      "通用性最高、價格最親民，非常適合純做筆記、標註 PDF 的學生族群。",
      "銷售前請主動告知「無壓力感應」且磁吸僅供收納、不會無線充電。"
    ]
  },
  "pr-acc-ap5": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "設計型態", value: "開放式半入耳設計" },
      { label: "充電介面", value: "USB-C 充電盒" },
      { label: "音訊技術", value: "個人化空間音訊" },
      { label: "防汗抗水", value: "IP54 防塵抗汗抗水" }
    ],
    specs: [
      { label: "設計與配戴", value: "輕巧半入耳式造型，久戴無壓迫感" },
      { label: "音訊特色", value: "個人化空間音訊（動態頭部追蹤）、語音隔離通話降噪、自適應等化" },
      { label: "充電盒", value: "USB-C 充電盒，總聆聽時間最長可達 30 小時" },
      { label: "防護等級", value: "耳機與充電盒具備防塵與抗汗抗水功能" }
    ],
    serviceNotes: [
      "適合不習慣入耳式矽膠耳塞的顧客。",
      "門市清潔保養時建議使用乾燥軟布與細軟毛刷，避免液體滲入網孔。"
    ]
  },
  "pr-acc-app3": {
    releaseYear: "2025 年款",
    highlights: [
      { label: "設計型態", value: "入耳式矽膠耳塞" },
      { label: "降噪能力", value: "新一代主動式降噪" },
      { label: "充電盒", value: "MagSafe (USB-C) + 揚聲器" },
      { label: "尋找支援", value: "精確尋找 UWB" }
    ],
    specs: [
      { label: "降噪與通透", value: "主動式降噪、適應性音訊、對話感知與通透模式" },
      { label: "健康與聽力", value: "支援聽力測試、聽力保護與心率感測等進階健康功能" },
      { label: "充電盒", value: "MagSafe 充電盒 (USB-C)，支援 Apple Watch 充電器與 Qi 無線充電，內建揚聲器與掛繩孔" },
      { label: "防護等級", value: "IP54 / IP57 防塵與抗汗抗水" }
    ],
    serviceNotes: [
      "支援 AppleCare+ 保固延伸，涵蓋電池蓄電力低於 80% 免費更換與意外損壞服務。",
      "若顧客反應降噪效果變弱，可先協助檢查耳塞貼合度測試與麥克風網孔清潔。"
    ]
  },
  "pr-acc-hpmini2": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "定位", value: "精巧智慧揚聲器" },
      { label: "智慧家庭", value: "Thread / Matter 中樞" },
      { label: "音效技術", value: "360 度音場 + 立體聲配對" },
      { label: "接力功能", value: "UWB 靠近接力播放" }
    ],
    specs: [
      { label: "音訊技術", value: "全音域驅動單體與雙被動輻射器、360 度音訊導波管、計算音訊即時調音" },
      { label: "智慧家庭中樞", value: "內建家庭中樞，支援 Matter、Thread 邊界路由器與溫濕度感測" },
      { label: "互聯功能", value: "支援兩顆配對立體聲、多室廣播與 iPhone 靠近接力播放" },
      { label: "電源需求", value: "附原廠 20W USB-C 電源轉接器" }
    ],
    serviceNotes: [
      "可兩顆配對作為 Apple TV 4K 的無線立體聲揚聲器，提升客廳影音體驗。",
      "初次設定需使用 iPhone 或 iPad 靠近感應配對。"
    ]
  },
  "pr-acc-atv4": {
    releaseYear: "2026 年款",
    highlights: [
      { label: "畫質規格", value: "4K 杜比視界 / HDR10+" },
      { label: "音效格式", value: "杜比全景聲 Dolby Atmos" },
      { label: "遙控器", value: "USB-C Siri Remote" },
      { label: "智慧家庭", value: "內建 HomeKit / Thread 中樞" }
    ],
    specs: [
      { label: "影音規格", value: "4K HDR、杜比視界、HDR10+、杜比全景聲立體環繞音效" },
      { label: "連接埠", value: "HDMI 2.1、電源輸入（高階版含 Gigabit 乙太網路與 Thread 支援）" },
      { label: "遙控器", value: "鋁金屬 Siri Remote (USB-C 充電)，支援透過 iPhone「尋找」定位遙控器" },
      { label: "生態系整合", value: "支援 AirPlay、FaceTime 電視通話（連續互通相機）、iPhone 螢幕色彩校準" }
    ],
    serviceNotes: [
      "盒內不包含 HDMI 連接線，門市銷售時記得提醒顧客確認是否需加購高速 HDMI 2.1 線材。"
    ]
  }
};

// 產品詳細頁面 DOM 元素
const mainDashboardView = document.getElementById("mainDashboardView");
const productDetailPage = document.getElementById("productDetailPage");
const btnBackToPricing = document.getElementById("btnBackToPricing");
const btnDetailBackBottom = document.getElementById("btnDetailBackBottom");
const detailCrumbCat = document.getElementById("detailCrumbCat");
const detailCrumbName = document.getElementById("detailCrumbName");
const btnDetailEdit = document.getElementById("btnDetailEdit");
const btnDetailOfficialUrl = document.getElementById("btnDetailOfficialUrl");

const detailCatBadge = document.getElementById("detailCatBadge");
const detailYearBadge = document.getElementById("detailYearBadge");
const detailHeroTitle = document.getElementById("detailHeroTitle");
const detailHeroSpec = document.getElementById("detailHeroSpec");
const detailHeroPrice = document.getElementById("detailHeroPrice");
const detailHeroUpdated = document.getElementById("detailHeroUpdated");
const detailHighlightsGrid = document.getElementById("detailHighlightsGrid");

const detailSpecCount = document.getElementById("detailSpecCount");
const detailSpecTableBody = document.getElementById("detailSpecTableBody");
const detailVariantCount = document.getElementById("detailVariantCount");
const detailVariantList = document.getElementById("detailVariantList");
const detailServiceList = document.getElementById("detailServiceList");

const btnDetailPrev = document.getElementById("btnDetailPrev");
const btnDetailNext = document.getElementById("btnDetailNext");
const inputPriceCustomSpecs = document.getElementById("inputPriceCustomSpecs");

let activeDetailItemId = null;
let savedScrollY = 0;

function getProductDetailData(item) {
  const builtin = PRODUCT_DETAILS_MAP[item.id] || {};
  const specs =
    Array.isArray(item.customSpecs) && item.customSpecs.length > 0
      ? item.customSpecs
      : builtin.specs || [
          { label: "產品分類", value: CATEGORY_DISPLAY_NAMES[item.category] || item.category },
          { label: "規格簡述", value: item.spec || "Apple 台灣官網新品" },
          { label: "官網起售價", value: `${formatTWD(item.startPrice)} 起` }
        ];

  const highlights =
    builtin.highlights && builtin.highlights.length > 0
      ? builtin.highlights
      : [
          { label: "產品分類", value: CATEGORY_DISPLAY_NAMES[item.category] || item.category },
          { label: "核心規格", value: item.spec || "Apple 原廠新品" },
          { label: "官網起售價", value: `${formatTWD(item.startPrice)} 起` },
          { label: "配置數量", value: `${(item.variants || []).length || 1} 種規格` }
        ];

  const serviceNotes =
    builtin.serviceNotes && builtin.serviceNotes.length > 0
      ? builtin.serviceNotes
      : [
          "實際供貨顏色、客製化規格與價格請以 Apple 台灣官網即時顯示為準。",
          "可透過右上角「編輯此商品」補充或更新此商品的詳細規格與各容量售價。"
        ];

  return {
    releaseYear: builtin.releaseYear || "台灣官網現役",
    highlights,
    specs,
    serviceNotes
  };
}

function renderProductDetailPage(itemId) {
  const item = priceDB.items.find((i) => i.id === itemId);
  if (!item) {
    closeProductDetail(false);
    return;
  }

  activeDetailItemId = item.id;
  const detail = getProductDetailData(item);
  const catLabel = CATEGORY_DISPLAY_NAMES[item.category] || item.category;
  const officialUrl = item.url || OFFICIAL_CATEGORY_URLS[item.category] || "https://www.apple.com/tw/shop";

  // 麵包屑與頂部按鈕
  detailCrumbCat.textContent = catLabel;
  detailCrumbName.textContent = item.name;
  btnDetailOfficialUrl.href = officialUrl;

  // 主視覺卡
  detailCatBadge.textContent = catLabel;
  detailYearBadge.textContent = detail.releaseYear;
  detailHeroTitle.textContent = item.name;
  detailHeroSpec.textContent = item.spec || "Apple 台灣官網新品";
  detailHeroPrice.textContent = `${formatTWD(item.startPrice)} 起`;
  detailHeroUpdated.textContent = item.updatedAt
    ? `最後更新：${item.updatedAt}`
    : `價格基準：${priceDB.lastSynced || "台灣官網建議售價"}`;

  // 核心規格亮點卡
  detailHighlightsGrid.innerHTML = detail.highlights
    .map(
      (h) => `
      <div class="highlight-stat-card">
        <span class="highlight-stat-label">${h.label}</span>
        <span class="highlight-stat-val">${h.value}</span>
      </div>`
    )
    .join("");

  // 完整技術規格表
  detailSpecCount.textContent = `共 ${detail.specs.length} 項規格`;
  detailSpecTableBody.innerHTML = detail.specs
    .map(
      (s) => `
      <tr>
        <th>${s.label}</th>
        <td>${s.value}</td>
      </tr>`
    )
    .join("");

  // 容量與配置售價明細
  const variants =
    item.variants && item.variants.length > 0
      ? item.variants
      : [{ label: "官網起售價", price: `${formatTWD(item.startPrice)} 起` }];
  detailVariantCount.textContent = `${variants.length} 種配置`;
  detailVariantList.innerHTML = variants
    .map(
      (v) => `
      <div class="price-variant-row">
        <span class="price-variant-label">${v.label}</span>
        <span class="price-variant-val">${v.price}</span>
      </div>`
    )
    .join("");

  // 門市諮詢重點
  detailServiceList.innerHTML = detail.serviceNotes.map((n) => `<li>${n}</li>`).join("");

  // 同分類上下一款按鈕狀態
  const sameCatItems = priceDB.items.filter((i) => i.category === item.category);
  const idx = sameCatItems.findIndex((i) => i.id === item.id);
  const prevItem = idx > 0 ? sameCatItems[idx - 1] : null;
  const nextItem = idx >= 0 && idx < sameCatItems.length - 1 ? sameCatItems[idx + 1] : null;

  btnDetailPrev.disabled = !prevItem;
  btnDetailPrev.textContent = prevItem ? `← ${prevItem.name}` : "← 已是第一款";
  btnDetailPrev.dataset.targetId = prevItem ? prevItem.id : "";

  btnDetailNext.disabled = !nextItem;
  btnDetailNext.textContent = nextItem ? `${nextItem.name} →` : "已是最後一款 →";
  btnDetailNext.dataset.targetId = nextItem ? nextItem.id : "";

  // 渲染跨模組相容性連動卡片 (OS 支援度 & Apple Pencil 相容清單)
  if (typeof renderDetailCrossModuleCard === "function") {
    renderDetailCrossModuleCard(item);
  }
  if (typeof updateDetailCompareButton === "function") {
    updateDetailCompareButton(item.id);
  }
}

let pushedProductHistory = false;

function showProductDetailView(itemId) {
  if (!activeDetailItemId) {
    savedScrollY = window.scrollY;
  }
  renderProductDetailPage(itemId);
  mainDashboardView.classList.add("is-hidden");
  productDetailPage.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function hideProductDetailView(restoreScroll = true) {
  activeDetailItemId = null;
  productDetailPage.classList.add("is-hidden");
  mainDashboardView.classList.remove("is-hidden");
  if (restoreScroll) {
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollY, behavior: "instant" });
    });
  }
}

function openProductDetail(itemId, options = {}) {
  const { replaceHash = false } = options;
  const targetHash = `#product=${encodeURIComponent(itemId)}`;

  if (!activeDetailItemId) {
    savedScrollY = window.scrollY;
  }

  if (replaceHash || activeDetailItemId) {
    // 若已在詳情頁內切換上/下一款或透過全域搜尋切換商品，使用 replaceState 確保按上一頁直接回總覽
    history.replaceState(null, "", targetHash);
    showProductDetailView(itemId);
  } else if (window.location.hash === targetHash) {
    showProductDetailView(itemId);
  } else {
    pushedProductHistory = true;
    window.location.hash = targetHash;
  }
}

function closeProductDetail(restoreScroll = true) {
  if (!activeDetailItemId) return;

  if (window.location.hash.startsWith("#product=")) {
    if (pushedProductHistory) {
      pushedProductHistory = false;
      history.back();
      return;
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }
  hideProductDetailView(restoreScroll);
}

function parseProductIdFromHash(hashStr) {
  if (!hashStr || !hashStr.startsWith("#product=")) return null;
  try {
    return decodeURIComponent(hashStr.slice("#product=".length));
  } catch (e) {
    return hashStr.slice("#product=".length);
  }
}

function handleHashRoute() {
  const prodId = parseProductIdFromHash(window.location.hash);
  if (prodId) {
    const exists = priceDB.items.some((i) => i.id === prodId);
    if (exists) {
      showProductDetailView(prodId);
      return;
    }
  }
  if (activeDetailItemId) {
    pushedProductHistory = false;
    hideProductDetailView(true);
  }
}

function initProductDetailModule() {
  btnBackToPricing.addEventListener("click", () => closeProductDetail(true));
  btnDetailBackBottom.addEventListener("click", () => closeProductDetail(true));

  btnDetailEdit.addEventListener("click", () => {
    if (activeDetailItemId) {
      openPriceModal("edit", activeDetailItemId);
    }
  });

  btnDetailPrev.addEventListener("click", () => {
    const tid = btnDetailPrev.dataset.targetId;
    if (tid) {
      openProductDetail(tid, { replaceHash: true });
    }
  });

  btnDetailNext.addEventListener("click", () => {
    const tid = btnDetailNext.dataset.targetId;
    if (tid) {
      openProductDetail(tid, { replaceHash: true });
    }
  });

  // 監聽瀏覽器上一頁 / 下一頁的 Hash 變化
  window.addEventListener("hashchange", handleHashRoute);

  // 初始化時檢查網址列是否已帶有 #product=...
  handleHashRoute();
}



/* ==========================================================================
   8. 頂部導覽列吸附 (Sticky) 與當前區塊自動高亮 (IntersectionObserver)
   ========================================================================== */

const quickNavLinks = document.querySelectorAll("#quickNav .quick-nav-btn");
const trackedSectionIds = [
  "panelConverter",
  "panelOSCompatibility",
  "panelPencilCompatibility",
  "panelApplePricing"
];

function setActiveNavSection(sectionId) {
  quickNavLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section") === sectionId);
  });
}

function initStickyNavObserver() {
  const sections = trackedSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length === 0) return;

  // 點擊導覽按鈕時立即高亮並平滑捲動
  quickNavLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("data-section");
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      e.preventDefault();
      setActiveNavSection(targetId);
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      // 使用 replaceState 更新錨點，避免汙染返回詳情頁的瀏覽紀錄
      history.replaceState(null, "", `#${targetId}`);
    });
  });

  const visibleRatios = new Map();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (activeDetailItemId) return;
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestScore = 0;
        trackedSectionIds.forEach((id) => {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveNavSection(bestId);
        }
      },
      {
        rootMargin: "-18% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75]
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 捲動至最頂端或最底端時的邊界修正
  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    if (activeDetailItemId || scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const nearBottom = window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (scrollTop < 120) {
        setActiveNavSection("panelConverter");
      } else if (nearBottom) {
        setActiveNavSection("panelApplePricing");
      }
      scrollTicking = false;
    });
  });
}



/* ==========================================================================
   9. 全域快速搜尋 (Ctrl+K / Cmd+K Command Palette)
   ========================================================================== */

const btnOpenGlobalSearch = document.getElementById("btnOpenGlobalSearch");
const globalSearchKbd = document.getElementById("globalSearchKbd");
const globalSearchModal = document.getElementById("globalSearchModal");
const globalSearchInput = document.getElementById("globalSearchInput");
const btnClearGlobalSearch = document.getElementById("btnClearGlobalSearch");
const globalSearchResults = document.getElementById("globalSearchResults");
const globalSearchCount = document.getElementById("globalSearchCount");

let cmdFlatItems = [];
let cmdSelectedIndex = -1;

function openGlobalSearch() {
  globalSearchModal.classList.add("open");
  globalSearchModal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
  renderGlobalSearchResults(globalSearchInput.value);
  requestAnimationFrame(() => {
    globalSearchInput.focus();
    globalSearchInput.select();
  });
}

function closeGlobalSearch() {
  globalSearchModal.classList.remove("open");
  globalSearchModal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function jumpToDashboardSection(sectionId, callback) {
  const executeJump = () => {
    if (typeof callback === "function") callback();
    const el = document.getElementById(sectionId);
    if (el) {
      setActiveNavSection(sectionId);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (activeDetailItemId) {
    pushedProductHistory = false;
    history.replaceState(null, "", `#${sectionId}`);
    hideProductDetailView(false);
    requestAnimationFrame(executeJump);
  } else {
    executeJump();
  }
}

function buildGlobalSearchGroups(rawQuery) {
  const kw = rawQuery.trim().toLowerCase();
  if (!kw) return [];

  const groups = [];

  // 1. 官網新品售價與詳情
  const priceMatches = priceDB.items
    .filter((item) => {
      const varText = (item.variants || []).map((v) => `${v.label} ${v.price}`).join(" ");
      const hay = `${item.name} ${item.spec || ""} ${CATEGORY_DISPLAY_NAMES[item.category] || ""} ${varText} ${item.startPrice}`;
      return fuzzyMatchQuery(hay, kw);
    })
    .slice(0, 6)
    .map((item) => ({
      title: item.name,
      sub: item.spec || `${CATEGORY_DISPLAY_NAMES[item.category] || item.category} · 台灣官網新品`,
      badge: `${formatTWD(item.startPrice)} 起`,
      badgeClass: "tag-price",
      action: () => {
        closeGlobalSearch();
        openProductDetail(item.id);
      }
    }));

  if (priceMatches.length > 0) {
    groups.push({ label: "官網新品售價與詳細規格", items: priceMatches });
  }

  // 2. OS 系統相容性
  const osMatches = [];
  const catOrder = ["iphone", "ipad", "mac", "watch"];
  catOrder.forEach((cat) => {
    const catData = osDB[cat];
    if (!catData) return;
    catData.devices.forEach((dev) => {
      const hay = `${dev.name} ${dev.chip} ${dev.year} ${dev.note || ""} ${catData.osLabel}`;
      if (fuzzyMatchQuery(hay, kw)) {
        osMatches.push({
          title: dev.name,
          sub: `${dev.chip} · ${dev.year} 年 · 出廠 ${catData.osLabel} ${dev.minOS}`,
          badge: `最高 ${catData.osLabel} ${dev.maxOS}`,
          badgeClass: "tag-os",
          action: () => {
            closeGlobalSearch();
            jumpToDashboardSection("panelOSCompatibility", () => {
              switchOSCategory(cat);
              selectSpecificDevice(dev.id);
            });
          }
        });
      }
    });
  });

  if (osMatches.length > 0) {
    groups.push({ label: "OS 系統相容性", items: osMatches.slice(0, 6) });
  }

  // 3. Apple Pencil 相容性 (iPad 與 Pencil 雙向)
  const pencilMatches = [];

  PENCIL_DB.forEach((pencil) => {
    if (fuzzyMatchQuery(`${pencil.name} ${pencil.note}`, kw)) {
      const count = IPAD_PENCIL_MAP.filter((i) => i.pencils.includes(pencil.id)).length;
      pencilMatches.push({
        title: pencil.name,
        sub: pencil.note,
        badge: `相容 ${count} 款 iPad`,
        badgeClass: "tag-pencil",
        action: () => {
          closeGlobalSearch();
          jumpToDashboardSection("panelPencilCompatibility", () => {
            currentPencilMode = "pencil2ipad";
            pencilModeTabs.forEach((b) =>
              b.classList.toggle("active", b.getAttribute("data-pmode") === "pencil2ipad")
            );
            renderPencilSelect();
            pencilMainSelect.value = pencil.id;
            renderPencilResult();
          });
        }
      });
    }
  });

  IPAD_PENCIL_MAP.forEach((ipad) => {
    if (fuzzyMatchQuery(`${ipad.name} ${ipad.group}`, kw)) {
      const supportedNames = ipad.pencils
        .map((pid) => {
          const p = PENCIL_DB.find((x) => x.id === pid);
          return p ? p.name.replace("Apple ", "") : pid;
        })
        .join(" / ");
      pencilMatches.push({
        title: ipad.name,
        sub: `相容：${supportedNames}`,
        badge: `${ipad.pencils.length} 款 Pencil`,
        badgeClass: "tag-pencil",
        action: () => {
          closeGlobalSearch();
          jumpToDashboardSection("panelPencilCompatibility", () => {
            currentPencilMode = "ipad2pencil";
            pencilModeTabs.forEach((b) =>
              b.classList.toggle("active", b.getAttribute("data-pmode") === "ipad2pencil")
            );
            renderPencilSelect();
            pencilMainSelect.value = ipad.id;
            renderPencilResult();
          });
        }
      });
    }
  });

  if (pencilMatches.length > 0) {
    groups.push({ label: "Apple Pencil 相容性", items: pencilMatches.slice(0, 6) });
  }

  return groups;
}

function updateCmdSelectionHighlight() {
  const btns = globalSearchResults.querySelectorAll(".cmd-item");
  btns.forEach((btn, idx) => {
    const active = idx === cmdSelectedIndex;
    btn.classList.toggle("is-selected", active);
    if (active) {
      btn.scrollIntoView({ block: "nearest" });
    }
  });
}

function renderGlobalSearchResults(rawQuery) {
  const kw = rawQuery.trim();
  btnClearGlobalSearch.classList.toggle("is-hidden", kw.length === 0);
  globalSearchResults.innerHTML = "";
  cmdFlatItems = [];
  cmdSelectedIndex = -1;

  if (!kw) {
    globalSearchCount.textContent = "輸入關鍵字跨模組即時檢索";
    const suggestWrap = document.createElement("div");
    suggestWrap.className = "cmd-group";
    suggestWrap.innerHTML = `<div class="cmd-group-title"><span>熱門搜尋範例</span></div>`;

    const chipsRow = document.createElement("div");
    chipsRow.className = "cmd-quick-chips";
    ["iPad Air", "M4", "iPhone 18 Pro", "Pencil Pro", "Watch Ultra", "MacBook Air"].forEach((sample) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "cmd-quick-chip";
      chip.textContent = sample;
      chip.addEventListener("click", () => {
        globalSearchInput.value = sample;
        renderGlobalSearchResults(sample);
        globalSearchInput.focus();
      });
      chipsRow.appendChild(chip);
    });
    suggestWrap.appendChild(chipsRow);
    globalSearchResults.appendChild(suggestWrap);

    // 快速區塊跳轉
    const quickSecGroup = document.createElement("div");
    quickSecGroup.className = "cmd-group";
    quickSecGroup.innerHTML = `<div class="cmd-group-title"><span>快速跳轉功能模組</span></div>`;
    const sections = [
      { id: "panelConverter", title: "民國日期換算 & 90 天保固對照", sub: "日期雙向換算與原廠 90 天保固推算" },
      { id: "panelOSCompatibility", title: "OS 系統相容性查詢", sub: "查詢 iPhone / iPad / Mac / Watch 最高支援系統" },
      { id: "panelPencilCompatibility", title: "Apple Pencil 雙向相容性查詢", sub: "依 iPad 或 Pencil 雙向查詢支援清單" },
      { id: "panelApplePricing", title: "Apple 台灣官網新品售價一覽", sub: "檢視官網起售價、容量表與詳細硬體規格" }
    ];
    sections.forEach((sec) => {
      const idx = cmdFlatItems.length;
      const itemObj = {
        action: () => {
          closeGlobalSearch();
          jumpToDashboardSection(sec.id);
        }
      };
      cmdFlatItems.push(itemObj);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item";
      btn.innerHTML = `
        <div class="cmd-item-left">
          <div class="cmd-item-title">${sec.title}</div>
          <div class="cmd-item-sub">${sec.sub}</div>
        </div>
        <div class="cmd-item-right"><span class="cmd-tag">前往區塊</span></div>
      `;
      btn.addEventListener("mouseenter", () => {
        cmdSelectedIndex = idx;
        updateCmdSelectionHighlight();
      });
      btn.addEventListener("click", itemObj.action);
      quickSecGroup.appendChild(btn);
    });
    globalSearchResults.appendChild(quickSecGroup);
    return;
  }

  const groups = buildGlobalSearchGroups(kw);
  if (groups.length === 0) {
    globalSearchCount.textContent = "找不到符合項目";
    globalSearchResults.innerHTML = `<div class="cmd-empty">找不到與「${kw}」相關的裝置、OS 支援度、Pencil 或商品售價。</div>`;
    return;
  }

  groups.forEach((group) => {
    const groupEl = document.createElement("div");
    groupEl.className = "cmd-group";
    groupEl.innerHTML = `<div class="cmd-group-title"><span>${group.label}</span><span>${group.items.length} 筆</span></div>`;

    group.items.forEach((item) => {
      const idx = cmdFlatItems.length;
      cmdFlatItems.push(item);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item";
      btn.innerHTML = `
        <div class="cmd-item-left">
          <div class="cmd-item-title">${item.title}</div>
          <div class="cmd-item-sub">${item.sub}</div>
        </div>
        <div class="cmd-item-right">
          <span class="cmd-tag ${item.badgeClass}">${item.badge}</span>
        </div>
      `;
      btn.addEventListener("mouseenter", () => {
        cmdSelectedIndex = idx;
        updateCmdSelectionHighlight();
      });
      btn.addEventListener("click", item.action);
      groupEl.appendChild(btn);
    });

    globalSearchResults.appendChild(groupEl);
  });

  cmdSelectedIndex = 0;
  updateCmdSelectionHighlight();
  globalSearchCount.textContent = `共找到 ${cmdFlatItems.length} 筆跨模組結果`;
}

function initGlobalSearchModule() {
  // 依作業系統顯示 ⌘K 或 Ctrl+K
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  if (globalSearchKbd) {
    globalSearchKbd.textContent = isMac ? "⌘K" : "Ctrl+K";
  }

  btnOpenGlobalSearch.addEventListener("click", openGlobalSearch);

  globalSearchModal.addEventListener("click", (e) => {
    if (e.target === globalSearchModal) {
      closeGlobalSearch();
    }
  });

  globalSearchInput.addEventListener("input", () => {
    renderGlobalSearchResults(globalSearchInput.value);
  });

  btnClearGlobalSearch.addEventListener("click", () => {
    globalSearchInput.value = "";
    renderGlobalSearchResults("");
    globalSearchInput.focus();
  });

  // 全域快捷鍵：Ctrl+K / Cmd+K 開關搜尋、上下鍵選取、Enter 開啟、Esc 關閉
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (globalSearchModal.classList.contains("open")) {
        closeGlobalSearch();
      } else {
        openGlobalSearch();
      }
      return;
    }

    if (globalSearchModal.classList.contains("open")) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeGlobalSearch();
        return;
      }
      if (e.key === "ArrowDown" && cmdFlatItems.length > 0) {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex + 1) % cmdFlatItems.length;
        updateCmdSelectionHighlight();
        return;
      }
      if (e.key === "ArrowUp" && cmdFlatItems.length > 0) {
        e.preventDefault();
        cmdSelectedIndex = (cmdSelectedIndex - 1 + cmdFlatItems.length) % cmdFlatItems.length;
        updateCmdSelectionHighlight();
        return;
      }
      if (e.key === "Enter" && cmdSelectedIndex >= 0 && cmdFlatItems[cmdSelectedIndex]) {
        e.preventDefault();
        cmdFlatItems[cmdSelectedIndex].action();
        return;
      }
      return;
    }

    // 非全域搜尋狀態下的 Esc 處理
    if (e.key === "Escape") {
      if (compareModal && compareModal.classList.contains("open")) {
        closeCompareModal();
      } else if (priceDataModal.classList.contains("open")) {
        closePriceModal();
      } else if (customDataModal.classList.contains("open")) {
        closeCustomModal();
      } else if (activeDetailItemId) {
        closeProductDetail(true);
      }
    }
  });
}




/* ==========================================================================
   10. 跨模組資料連動 & 機型並排規格比較 (Cross-Module Links & Compare Mode)
   ========================================================================== */

// 明確對應表：商品 ID -> OS 資料庫 ID / Pencil 對照 ID
const CROSS_MODULE_LINKS = {
  // iPhone
  "pr-ip-duo": { osCat: "iphone", osId: "ip-duo" },
  "pr-ip-18pm": { osCat: "iphone", osId: "ip-18pm" },
  "pr-ip-18p": { osCat: "iphone", osId: "ip-18pm" },
  "pr-ip-air": { osCat: "iphone", osId: "ip-17air" },
  "pr-ip-17": { osCat: "iphone", osId: "ip-17" },
  "pr-ip-17e": { osCat: "iphone", osId: "ip-17e" },
  "pr-ip-16": { osCat: "iphone", osId: "ip-16" },
  // iPad
  "pr-ipad-pro": { osCat: "ipad", osId: "ipad-pro-m5", pencilIpadId: "ipad-pro-m5-11" },
  "pr-ipad-air": { osCat: "ipad", osId: "ipad-air-m4", pencilIpadId: "ipad-air-m4-11" },
  "pr-ipad-mini8": { osCat: "ipad", osId: "ipad-mini-a20", pencilIpadId: "ipad-mini-a20" },
  "pr-ipad-a16": { osCat: "ipad", osId: "ipad-a16", pencilIpadId: "ipad-a16" },
  // Mac
  "pr-mac-neo": { osCat: "mac", osId: "mac-neo-2026" },
  "pr-mba-13": { osCat: "mac", osId: "mba-m5" },
  "pr-mba-15": { osCat: "mac", osId: "mba-m5" },
  "pr-mbp-14": { osCat: "mac", osId: "mbp-m6" },
  "pr-imac-m6": { osCat: "mac", osId: "imac-m6" },
  "pr-mac-mini": { osCat: "mac", osId: "mac-mini-m6" },
  // Apple Watch
  "pr-aw-s12": { osCat: "watch", osId: "aw-s12" },
  "pr-aw-se3": { osCat: "watch", osId: "aw-se3" },
  "pr-aw-u4": { osCat: "watch", osId: "aw-u4" },
  // Apple Pencil (反向連動 iPad 清單)
  "pr-acc-ppro": { pencilId: "ppro" },
  "pr-acc-p2": { pencilId: "p2" },
  "pr-acc-p1": { pencilId: "p1" },
  "pr-acc-pusbc": { pencilId: "pusbc" }
};

function resolveCrossModuleLinks(item) {
  const result = {
    osInfo: null,
    pencilForIpad: null,
    ipadsForPencil: null
  };

  if (!item) return result;
  const link = CROSS_MODULE_LINKS[item.id] || {};

  // 1. 解析 OS 相容性
  const osCat = link.osCat || (["iphone", "ipad", "mac", "watch"].includes(item.category) ? item.category : null);
  if (osCat && osDB && osDB[osCat]) {
    const catData = osDB[osCat];
    let matchedDev = link.osId ? catData.devices.find((d) => d.id === link.osId) : null;

    // 若為使用者手動新增的商品，嘗試依名稱關鍵字自動匹配
    if (!matchedDev) {
      const baseName = item.name.toLowerCase().replace(/\(.*?\)/g, "").trim();
      matchedDev = catData.devices.find((d) => d.name.toLowerCase().includes(baseName));
    }

    if (matchedDev) {
      const maxVerObj = catData.versions.find((v) => v.major === matchedDev.maxOS);
      result.osInfo = {
        cat: osCat,
        osLabel: catData.osLabel,
        device: matchedDev,
        maxLatest: maxVerObj ? maxVerObj.latest : String(matchedDev.maxOS)
      };
    }
  }

  // 2. 解析 iPad 相容的 Apple Pencil 清單
  if (item.category === "ipad") {
    let ipadEntry = link.pencilIpadId
      ? IPAD_PENCIL_MAP.find((i) => i.id === link.pencilIpadId)
      : null;

    if (!ipadEntry) {
      const baseName = item.name.toLowerCase().replace(/\(.*?\)/g, "").trim();
      ipadEntry = IPAD_PENCIL_MAP.find((i) => i.name.toLowerCase().includes(baseName));
    }

    if (ipadEntry) {
      const pencils = ipadEntry.pencils
        .map((pid) => {
          const p = PENCIL_DB.find((x) => x.id === pid);
          if (!p) return null;
          const needAdapter = pid === "p1" && (ipadEntry.id === "ipad-10" || ipadEntry.id === "ipad-a16");
          return { ...p, needAdapter };
        })
        .filter(Boolean);

      result.pencilForIpad = {
        ipadEntry,
        pencils
      };
    }
  }

  // 3. 解析 Apple Pencil 反向相容的 iPad 清單
  if (link.pencilId) {
    const pencilObj = PENCIL_DB.find((p) => p.id === link.pencilId);
    if (pencilObj) {
      const ipads = IPAD_PENCIL_MAP.filter((i) => i.pencils.includes(link.pencilId));
      result.ipadsForPencil = {
        pencil: pencilObj,
        ipads
      };
    }
  }

  return result;
}

// 渲染「產品詳細資料頁」內的跨模組相容性連動卡片
const detailCrossModuleCard = document.getElementById("detailCrossModuleCard");
const detailCrossBadge = document.getElementById("detailCrossBadge");
const detailCrossGrid = document.getElementById("detailCrossGrid");

function renderDetailCrossModuleCard(item) {
  const links = resolveCrossModuleLinks(item);
  const boxes = [];

  if (links.osInfo) {
    const { cat, osLabel, device, maxLatest } = links.osInfo;
    const aiBadge = device.ai
      ? `<span class="status-badge badge-supported">支援 Apple Intelligence</span>`
      : `<span class="status-badge badge-eol">不支援裝置端 AI</span>`;

    boxes.push({
      type: "os",
      cat,
      devId: device.id,
      html: `
        <div class="cross-link-box">
          <div class="cross-link-head">
            <span class="cross-link-title">OS 系統支援度</span>
            <button type="button" class="cross-link-jump" data-jump="os">前往 OS 查詢詳情 ›</button>
          </div>
          <div class="cross-os-row">
            <span class="max-os-pill is-latest">最高支援 ${osLabel} ${device.maxOS} (v${maxLatest})</span>
            <span class="status-badge badge-supported">出廠 ${osLabel} ${device.minOS}</span>
            ${aiBadge}
          </div>
          <p class="cross-link-note">${device.chip} · ${device.year} 年 · ${device.note}</p>
        </div>`
    });
  }

  if (links.pencilForIpad) {
    const { ipadEntry, pencils } = links.pencilForIpad;
    const listHtml = pencils
      .map(
        (p) => `
        <div class="cross-pencil-item">
          <div>
            <strong>${p.name}</strong>
            <div class="cross-pencil-sub">${p.note}</div>
          </div>
          <span class="status-badge ${p.needAdapter ? "badge-security" : "badge-supported"}">
            ${p.needAdapter ? "需轉接器" : "原生相容"}
          </span>
        </div>`
      )
      .join("");

    boxes.push({
      type: "ipad2pencil",
      targetId: ipadEntry.id,
      html: `
        <div class="cross-link-box">
          <div class="cross-link-head">
            <span class="cross-link-title">相容 Apple Pencil 清單 (${pencils.length} 款)</span>
            <button type="button" class="cross-link-jump" data-jump="ipad2pencil">前往 Pencil 雙向查詢 ›</button>
          </div>
          <div class="cross-pencil-list">${listHtml}</div>
        </div>`
    });
  }

  if (links.ipadsForPencil) {
    const { pencil, ipads } = links.ipadsForPencil;
    const previewTags = ipads
      .slice(0, 8)
      .map((i) => `<span class="cross-ipad-tag">${i.name}</span>`)
      .join("");
    const moreTag =
      ipads.length > 8
        ? `<span class="cross-ipad-tag">⋯ 等共 ${ipads.length} 款 iPad</span>`
        : "";

    boxes.push({
      type: "pencil2ipad",
      targetId: pencil.id,
      html: `
        <div class="cross-link-box">
          <div class="cross-link-head">
            <span class="cross-link-title">相容 iPad 機型清單 (共 ${ipads.length} 款)</span>
            <button type="button" class="cross-link-jump" data-jump="pencil2ipad">檢視完整相容表 ›</button>
          </div>
          <div class="cross-ipad-tags">${previewTags}${moreTag}</div>
        </div>`
    });
  }

  if (boxes.length === 0) {
    detailCrossModuleCard.classList.add("is-hidden");
    return;
  }

  detailCrossModuleCard.classList.remove("is-hidden");
  detailCrossBadge.textContent = `已連動 ${boxes.length} 項系統資料庫`;
  detailCrossGrid.innerHTML = boxes.map((b) => b.html).join("");

  // 綁定快速跳轉按鈕
  const osJumpBtn = detailCrossGrid.querySelector('[data-jump="os"]');
  if (osJumpBtn && links.osInfo) {
    osJumpBtn.addEventListener("click", () => {
      jumpToDashboardSection("panelOSCompatibility", () => {
        switchOSCategory(links.osInfo.cat);
        selectSpecificDevice(links.osInfo.device.id);
      });
    });
  }

  const ipad2pBtn = detailCrossGrid.querySelector('[data-jump="ipad2pencil"]');
  if (ipad2pBtn && links.pencilForIpad) {
    ipad2pBtn.addEventListener("click", () => {
      jumpToDashboardSection("panelPencilCompatibility", () => {
        currentPencilMode = "ipad2pencil";
        pencilModeTabs.forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-pmode") === "ipad2pencil")
        );
        renderPencilSelect();
        pencilMainSelect.value = links.pencilForIpad.ipadEntry.id;
        renderPencilResult();
      });
    });
  }

  const p2ipadBtn = detailCrossGrid.querySelector('[data-jump="pencil2ipad"]');
  if (p2ipadBtn && links.ipadsForPencil) {
    p2ipadBtn.addEventListener("click", () => {
      jumpToDashboardSection("panelPencilCompatibility", () => {
        currentPencilMode = "pencil2ipad";
        pencilModeTabs.forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-pmode") === "pencil2ipad")
        );
        renderPencilSelect();
        pencilMainSelect.value = links.ipadsForPencil.pencil.id;
        renderPencilResult();
      });
    });
  }
}

// ==========================================================================
// 機型並排規格比較 (Compare Mode) 邏輯
// ==========================================================================
const btnDetailCompare = document.getElementById("btnDetailCompare");
const compareDock = document.getElementById("compareDock");
const compareDockTitle = document.getElementById("compareDockTitle");
const compareDockChips = document.getElementById("compareDockChips");
const btnClearCompare = document.getElementById("btnClearCompare");
const btnOpenCompareModal = document.getElementById("btnOpenCompareModal");

const compareModal = document.getElementById("compareModal");
const compareModalTitle = document.getElementById("compareModalTitle");
const compareModalCatBadge = document.getElementById("compareModalCatBadge");
const chkCompareDiffOnly = document.getElementById("chkCompareDiffOnly");
const btnCloseCompareTop = document.getElementById("btnCloseCompareTop");
const btnCloseCompareBottom = document.getElementById("btnCloseCompareBottom");
const btnCompareClearAll = document.getElementById("btnCompareClearAll");
const compareTableHead = document.getElementById("compareTableHead");
const compareTableBody = document.getElementById("compareTableBody");

const MAX_COMPARE_COUNT = 3;
let compareSelectedIds = [];
let compareCategory = null;

function isItemCompared(itemId) {
  return compareSelectedIds.includes(itemId);
}

function updateDetailCompareButton(itemId) {
  if (!btnDetailCompare || !itemId) return;
  const active = isItemCompared(itemId);
  btnDetailCompare.classList.toggle("is-active", active);
  btnDetailCompare.textContent = active ? "✓ 已加入比較" : "＋ 加入比較";
}

function toggleCompareItem(itemId, forceState = null) {
  const item = priceDB.items.find((i) => i.id === itemId);
  if (!item) return;

  const alreadyIn = isItemCompared(itemId);
  const wantAdd = forceState !== null ? forceState : !alreadyIn;

  if (wantAdd) {
    if (alreadyIn) return;

    // 若切換至不同產品線，自動清空舊分類並提示
    if (compareCategory && compareCategory !== item.category && compareSelectedIds.length > 0) {
      compareSelectedIds = [];
      showToast(`已切換比較分類為「${CATEGORY_DISPLAY_NAMES[item.category] || item.category}」`);
    }

    if (compareSelectedIds.length >= MAX_COMPARE_COUNT) {
      showToast(`最多可同時並排比較 ${MAX_COMPARE_COUNT} 款同分類機型`);
      renderPriceCards();
      return;
    }

    compareCategory = item.category;
    compareSelectedIds.push(itemId);
  } else {
    compareSelectedIds = compareSelectedIds.filter((id) => id !== itemId);
    if (compareSelectedIds.length === 0) {
      compareCategory = null;
    }
  }

  renderCompareDock();
  renderPriceCards();
  if (activeDetailItemId) {
    updateDetailCompareButton(activeDetailItemId);
  }
  if (compareModal.classList.contains("open")) {
    if (compareSelectedIds.length < 2) {
      closeCompareModal();
    } else {
      renderCompareTable();
    }
  }
}

function clearCompareSelection() {
  compareSelectedIds = [];
  compareCategory = null;
  renderCompareDock();
  renderPriceCards();
  if (activeDetailItemId) {
    updateDetailCompareButton(activeDetailItemId);
  }
}

function renderCompareDock() {
  // 過濾掉可能已被刪除的商品
  compareSelectedIds = compareSelectedIds.filter((id) => priceDB.items.some((i) => i.id === id));
  if (compareSelectedIds.length === 0) {
    compareCategory = null;
    compareDock.classList.add("is-hidden");
    return;
  }

  const catName = CATEGORY_DISPLAY_NAMES[compareCategory] || compareCategory || "";
  compareDock.classList.remove("is-hidden");
  compareDockTitle.textContent = `${catName} 比較 (${compareSelectedIds.length}/${MAX_COMPARE_COUNT})`;

  compareDockChips.innerHTML = "";
  compareSelectedIds.forEach((id) => {
    const item = priceDB.items.find((i) => i.id === id);
    if (!item) return;
    const chip = document.createElement("span");
    chip.className = "compare-dock-chip";
    chip.innerHTML = `
      <span>${item.name}</span>
      <button type="button" class="compare-chip-remove" title="移除">✕</button>
    `;
    chip.querySelector(".compare-chip-remove").addEventListener("click", () => {
      toggleCompareItem(id, false);
    });
    compareDockChips.appendChild(chip);
  });

  if (compareSelectedIds.length >= 2) {
    btnOpenCompareModal.disabled = false;
    btnOpenCompareModal.textContent = `開始並排比較 (${compareSelectedIds.length})`;
  } else {
    btnOpenCompareModal.disabled = true;
    btnOpenCompareModal.textContent = "請再選 1 款比較";
  }
}

// 正規化規格欄位名稱，讓不同機型的同類規格對齊在同一列
function normalizeCompareSpecLabel(label) {
  const s = (label || "").trim();
  if (/^晶片/.test(s)) return "晶片";
  if (/顯示器|螢幕|錶殼與螢幕/.test(s)) return "顯示器";
  if (/^相機|視訊/.test(s)) return "相機系統";
  if (/連接埠|充電與介面|充電與連接埠|充電與傳輸|連接與無線|前置連接埠/.test(s)) return "連接埠與傳輸";
  if (/防塵防水|防水/.test(s)) return "防塵防水";
  if (/電池|續航|充電與續航/.test(s)) return "電池與續航";
  if (/機身|錶殼尺寸|尺寸與重量|體積/.test(s)) return "機身與尺寸";
  if (/儲存容量|起始儲存|記憶體/.test(s)) return "記憶體與容量";
  if (/相容配件|隨機配件|包裝內容|盒附/.test(s)) return "相容與隨附配件";
  if (/系統|出廠系統|預載系統|配對需求/.test(s)) return "系統與配對";
  return s;
}

function renderCompareTable() {
  const items = compareSelectedIds
    .map((id) => priceDB.items.find((i) => i.id === id))
    .filter(Boolean);

  if (items.length < 2) return;

  const catName = CATEGORY_DISPLAY_NAMES[items[0].category] || items[0].category;
  compareModalTitle.textContent = `${catName} 並排規格比較 (${items.length} 款)`;
  compareModalCatBadge.textContent = catName;

  const diffOnly = chkCompareDiffOnly.checked;
  const minPrice = Math.min(...items.map((i) => Number(i.startPrice) || 0));
  const detailsArr = items.map((i) => getProductDetailData(i));
  const linksArr = items.map((i) => resolveCrossModuleLinks(i));

  // 1. 表頭：各機型名稱、年份與移除／詳情按鈕
  compareTableHead.innerHTML = `
    <tr>
      <th class="compare-attr-col">比較項目</th>
      ${items
        .map(
          (item, idx) => `
        <th>
          <div class="compare-col-head">
            <div class="compare-col-top">
              <h4 class="compare-col-name">${item.name}</h4>
              <span class="detail-year-pill">${detailsArr[idx].releaseYear}</span>
            </div>
            <div class="compare-col-spec">${item.spec || "Apple 台灣官網新品"}</div>
            <div class="compare-col-actions">
              <button type="button" class="price-mini-btn btn-cmp-open-detail" data-id="${item.id}">查看詳情 ›</button>
              <button type="button" class="price-mini-btn btn-cmp-remove" data-id="${item.id}">移除</button>
            </div>
          </div>
        </th>`
        )
        .join("")}
    </tr>
  `;

  compareTableHead.querySelectorAll(".btn-cmp-open-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      closeCompareModal();
      if (id) openProductDetail(id);
    });
  });

  compareTableHead.querySelectorAll(".btn-cmp-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (id) toggleCompareItem(id, false);
    });
  });

  // 2. 組合比較列
  const rows = [];

  // (A) 官網起售價 & 價差
  const priceCells = items.map((item) => {
    const p = Number(item.startPrice) || 0;
    const diff = p - minPrice;
    const diffHtml =
      diff === 0
        ? `<span class="price-diff-badge is-lowest">此組最低價</span>`
        : `<span class="price-diff-badge is-higher">＋${formatTWD(diff)}</span>`;
    return {
      plain: String(p),
      html: `<div class="compare-price-big">${formatTWD(p)} 起</div>${diffHtml}`
    };
  });
  rows.push({ label: "官網起售價與價差", cells: priceCells, alwaysShow: true });

  // (B) 各容量與配置售價明細
  const variantCells = items.map((item) => {
    const vars =
      item.variants && item.variants.length > 0
        ? item.variants
        : [{ label: "官網起售價", price: `${formatTWD(item.startPrice)} 起` }];
    const html = `<div class="compare-variant-mini">${vars
      .map(
        (v) =>
          `<div class="compare-variant-mini-row"><span>${v.label}</span><strong>${v.price}</strong></div>`
      )
      .join("")}</div>`;
    const plain = vars.map((v) => `${v.label}:${v.price}`).join("|");
    return { plain, html };
  });
  rows.push({ label: "容量 / 配置售價", cells: variantCells, alwaysShow: true });

  // (C) 跨模組連動：最高支援 OS 版本
  if (linksArr.some((l) => l.osInfo)) {
    const osCells = linksArr.map((l) => {
      if (!l.osInfo) return { plain: "—", html: "—" };
      const { osLabel, device, maxLatest } = l.osInfo;
      const aiStr = device.ai ? "支援 Apple Intelligence" : "無裝置端 AI";
      return {
        plain: `${osLabel} ${device.maxOS} ${aiStr}`,
        html: `<strong>最高 ${osLabel} ${device.maxOS}</strong> (v${maxLatest})<br><span class="cross-pencil-sub">出廠 ${osLabel} ${device.minOS} · ${aiStr}</span>`
      };
    });
    rows.push({ label: "最高支援 OS", cells: osCells });
  }

  // (D) 跨模組連動：相容 Apple Pencil / 相容 iPad
  if (linksArr.some((l) => l.pencilForIpad)) {
    const pencilCells = linksArr.map((l) => {
      if (!l.pencilForIpad) return { plain: "—", html: "—" };
      const names = l.pencilForIpad.pencils.map((p) =>
        p.needAdapter ? `${p.name} (需轉接器)` : p.name
      );
      return {
        plain: names.join(" / "),
        html: names.map((n) => `<div>• ${n}</div>`).join("")
      };
    });
    rows.push({ label: "相容 Apple Pencil", cells: pencilCells });
  } else if (linksArr.some((l) => l.ipadsForPencil)) {
    const ipadCells = linksArr.map((l) => {
      if (!l.ipadsForPencil) return { plain: "—", html: "—" };
      const count = l.ipadsForPencil.ipads.length;
      const sample = l.ipadsForPencil.ipads
        .slice(0, 4)
        .map((i) => i.name)
        .join("、");
      return {
        plain: `${count} 款`,
        html: `<strong>相容 ${count} 款 iPad</strong><br><span class="cross-pencil-sub">${sample}${count > 4 ? " 等" : ""}</span>`
      };
    });
    rows.push({ label: "相容 iPad 範圍", cells: ipadCells });
  }

  // (E) 合併所有硬體技術規格列
  const specOrder = [];
  const itemSpecMaps = detailsArr.map((det) => {
    const map = new Map();
    (det.specs || []).forEach((s) => {
      const normKey = normalizeCompareSpecLabel(s.label);
      if (!specOrder.includes(normKey)) specOrder.push(normKey);
      if (map.has(normKey)) {
        map.set(normKey, `${map.get(normKey)}；${s.value}`);
      } else {
        map.set(normKey, s.value);
      }
    });
    return map;
  });

  specOrder.forEach((key) => {
    const cells = itemSpecMaps.map((m) => {
      const val = m.get(key) || "—";
      return { plain: val, html: val };
    });
    rows.push({ label: key, cells });
  });

  // (F) 門市諮詢重點
  const noteCells = detailsArr.map((det) => {
    const notes = det.serviceNotes || [];
    const plain = notes.join(" ");
    const html = notes.length > 0 ? notes.map((n) => `<div>• ${n}</div>`).join("") : "—";
    return { plain, html };
  });
  rows.push({ label: "門市諮詢重點", cells: noteCells });

  // 3. 輸出表格列（依「僅顯示差異項目」篩選並高亮差異列）
  const filteredRows = rows.filter((row) => {
    const uniqueVals = new Set(row.cells.map((c) => c.plain.trim()));
    row.isDifferent = uniqueVals.size > 1;
    if (diffOnly && !row.alwaysShow && !row.isDifferent) return false;
    return true;
  });

  compareTableBody.innerHTML = filteredRows
    .map(
      (row) => `
      <tr class="${row.isDifferent ? "is-diff-row" : ""}">
        <th class="compare-attr-col">${row.label}</th>
        ${row.cells.map((c) => `<td>${c.html}</td>`).join("")}
      </tr>`
    )
    .join("");
}

function openCompareModal() {
  if (compareSelectedIds.length < 2) {
    showToast("請至少勾選 2 款同分類機型進行比較");
    return;
  }
  renderCompareTable();
  compareModal.classList.add("open");
  compareModal.setAttribute("aria-hidden", "false");
  syncBodyScrollLock();
}

function closeCompareModal() {
  compareModal.classList.remove("open");
  compareModal.setAttribute("aria-hidden", "true");
  syncBodyScrollLock();
}

function initCompareAndCrossModule() {
  btnClearCompare.addEventListener("click", clearCompareSelection);
  btnOpenCompareModal.addEventListener("click", openCompareModal);
  btnCloseCompareTop.addEventListener("click", closeCompareModal);
  btnCloseCompareBottom.addEventListener("click", closeCompareModal);
  btnCompareClearAll.addEventListener("click", () => {
    clearCompareSelection();
    closeCompareModal();
  });

  compareModal.addEventListener("click", (e) => {
    if (e.target === compareModal) closeCompareModal();
  });

  chkCompareDiffOnly.addEventListener("change", () => {
    if (compareModal.classList.contains("open")) {
      renderCompareTable();
    }
  });

  if (btnDetailCompare) {
    btnDetailCompare.addEventListener("click", () => {
      if (activeDetailItemId) {
        toggleCompareItem(activeDetailItemId);
      }
    });
  }

  // 若初始進入時已透過 Hash 打開詳情頁，補跑一次跨模組連動渲染
  if (activeDetailItemId) {
    const currentItem = priceDB.items.find((i) => i.id === activeDetailItemId);
    if (currentItem) {
      renderDetailCrossModuleCard(currentItem);
      updateDetailCompareButton(currentItem.id);
    }
  }
}

/* ==========================================================================
   11. 統一啟動初始化 (Unified Boot — 避免 let/const 暫時性死區 TDZ 錯誤)
   ========================================================================== */
initPricingModule();
initProductDetailModule();
initStickyNavObserver();
initGlobalSearchModule();
initCompareAndCrossModule();


/* ==========================================================================
   12. PWA 離線快取與獨立 App 安裝控制 (v0.1.0)
   ========================================================================== */
function initPWA() {
  const btnInstallPwa = document.getElementById("btnInstallPwa");
  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (btnInstallPwa) {
      btnInstallPwa.classList.remove("is-hidden");
    }
  });

  if (btnInstallPwa) {
    btnInstallPwa.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      btnInstallPwa.classList.add("is-hidden");
      if (outcome === "accepted") {
        showToast("已開始安裝為獨立應用程式");
      }
    });
  }

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (btnInstallPwa) btnInstallPwa.classList.add("is-hidden");
    showToast("已成功安裝至主畫面 / 桌面");
  });

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", async () => {
      try {
        const reg = await navigator.serviceWorker.register("./sw.js");
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              showToast("偵測到新版本，重新整理即可套用更新");
            }
          });
        });
      } catch (err) {
        // 離線或受限環境下靜默忽略
      }
    });
  }
}

initPWA();
