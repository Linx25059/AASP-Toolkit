import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path
from playwright.sync_api import sync_playwright

# 輸出路徑（對應前端讀取的 data/prices.json）
OUTPUT_PATH = Path(__file__).resolve().parent.parent / "data" / "prices.json"

# 目標抓取清單：id 對應前端 data/prices.json 與 PRODUCT_DETAILS_MAP
TARGETS = [
    # --- iPhone ---
    {
        "id": "pr-ip-18p",
        "category": "iphone",
        "name": "iPhone 18 Pro",
        "url": "https://www.apple.com/tw/shop/buy-iphone/iphone-18-pro",
        "keyword": "iPhone 18 Pro",
    },
    {
        "id": "pr-ip-17",
        "category": "iphone",
        "name": "iPhone 17",
        "url": "https://www.apple.com/tw/shop/buy-iphone/iphone-17",
        "keyword": "iPhone 17",
    },
    {
        "id": "pr-ip-16",
        "category": "iphone",
        "name": "iPhone 16",
        "url": "https://www.apple.com/tw/shop/buy-iphone/iphone-16",
        "keyword": "iPhone 16",
    },
    # --- iPad ---
    {
        "id": "pr-ipad-pro",
        "category": "ipad",
        "name": "iPad Pro (M5)",
        "url": "https://www.apple.com/tw/shop/buy-ipad/ipad-pro",
        "keyword": "iPad Pro",
    },
    {
        "id": "pr-ipad-air",
        "category": "ipad",
        "name": "iPad Air (M4)",
        "url": "https://www.apple.com/tw/shop/buy-ipad/ipad-air",
        "keyword": "iPad Air",
    },
    {
        "id": "pr-ipad-mini8",
        "category": "ipad",
        "name": "iPad mini (A20 Pro)",
        "url": "https://www.apple.com/tw/shop/buy-ipad/ipad-mini",
        "keyword": "iPad mini",
    },
    {
        "id": "pr-ipad-a16",
        "category": "ipad",
        "name": "iPad (A16, 第 11 代)",
        "url": "https://www.apple.com/tw/shop/buy-ipad/ipad",
        "keyword": "iPad",
    },
    # --- Mac ---
    {
        "id": "pr-mba-13",
        "category": "mac",
        "name": "MacBook Air 13 吋 (M5)",
        "url": "https://www.apple.com/tw/shop/buy-mac/macbook-air",
        "keyword": "MacBook Air",
    },
    {
        "id": "pr-mbp-14",
        "category": "mac",
        "name": "MacBook Pro 14 吋 (M6)",
        "url": "https://www.apple.com/tw/shop/buy-mac/macbook-pro",
        "keyword": "MacBook Pro",
    },
    {
        "id": "pr-imac-m6",
        "category": "mac",
        "name": "iMac 24 吋 (M6)",
        "url": "https://www.apple.com/tw/shop/buy-mac/imac",
        "keyword": "iMac",
    },
    {
        "id": "pr-mac-mini",
        "category": "mac",
        "name": "Mac mini (M6)",
        "url": "https://www.apple.com/tw/shop/buy-mac/mac-mini",
        "keyword": "Mac mini",
    },
    # --- Apple Watch ---
    {
        "id": "pr-aw-s12",
        "category": "watch",
        "name": "Apple Watch Series 12",
        "url": "https://www.apple.com/tw/shop/buy-watch/apple-watch",
        "keyword": "Apple Watch",
    },
    {
        "id": "pr-aw-se3",
        "category": "watch",
        "name": "Apple Watch SE (第 3 代)",
        "url": "https://www.apple.com/tw/shop/buy-watch/apple-watch-se",
        "keyword": "Apple Watch SE",
    },
    {
        "id": "pr-aw-u4",
        "category": "watch",
        "name": "Apple Watch Ultra 4",
        "url": "https://www.apple.com/tw/shop/buy-watch/apple-watch-ultra",
        "keyword": "Apple Watch Ultra",
    },
    # --- 配件 ---
    {
        "id": "pr-acc-ppro",
        "category": "accessories",
        "name": "Apple Pencil Pro",
        "url": "https://www.apple.com/tw/shop/select-apple-pencil",
        "keyword": "Apple Pencil Pro",
    },
]


def load_existing_data() -> list[dict]:
    """讀取既有 prices.json，保留未被爬蟲覆蓋到的品項與自訂規格"""
    if not OUTPUT_PATH.exists():
        return []
    try:
        data = json.loads(OUTPUT_PATH.read_text(encoding="utf-8"))
        return data.get("items", [])
    except Exception:
        return []


def parse_prices_from_page(page) -> list[int]:
    """雙重解析：優先取 JSON-LD 結構化價格，其次掃描頁面可見 NT$ 標價"""
    prices = []

    # 1. 解析 <script type="application/ld+json">
    ld_scripts = page.locator('script[type="application/ld+json"]').all_text_contents()
    for raw in ld_scripts:
        try:
            obj = json.loads(raw)
            offers = obj.get("offers", {})
            if isinstance(offers, dict):
                for key in ("lowPrice", "price"):
                    if key in offers:
                        prices.append(int(float(offers[key])))
            elif isinstance(offers, list):
                for off in offers:
                    if isinstance(off, dict) and "price" in off:
                        prices.append(int(float(off["price"])))
        except Exception:
            continue

    # 2. 備援：從已渲染的 DOM 文字擷取所有 NT$ 金額
    if not prices:
        body_text = page.inner_text("body")
        matches = re.findall(r"NT\$\s*([\d,]{4,7})", body_text)
        for m in matches:
            val = int(m.replace(",", ""))
            if 1500 <= val <= 300000:
                prices.append(val)

    return sorted(set(prices))


def scrape_all():
    tz_tw = timezone(timedelta(hours=8))
    now_str = datetime.now(tz_tw).strftime("%Y-%m-%d %H:%M")

    existing_items = load_existing_data()
    items_by_id = {item["id"]: dict(item) for item in existing_items if "id" in item}
    ordered_ids = [item["id"] for item in existing_items if "id" in item]

    updated_count = 0

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            locale="zh-TW",
            user_agent=(
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/130.0.0.0 Safari/537.36"
            ),
        )
        page = context.new_page()

        for target in TARGETS:
            tid = target["id"]
            old_item = items_by_id.get(tid, {})
            print(f"正在抓取: {target['name']} ({target['url']})")

            try:
                page.goto(target["url"], wait_until="domcontentloaded", timeout=30000)
                page.wait_for_timeout(2500)

                title_text = page.title().replace(" - Apple (台灣)", "").strip()
                found_prices = parse_prices_from_page(page)

                if found_prices:
                    start_price = found_prices[0]
                    variants = old_item.get("variants") or [
                        {"label": f"官網配置 {idx + 1}", "price": f"NT${val:,}"}
                        for idx, val in enumerate(found_prices[:5])
                    ]
                    # 若原本只有單一價位或起售價變動，同步更新首筆配置價
                    if len(found_prices) > 1 and not old_item.get("variants"):
                        variants = [
                            {"label": f"官網配置 {idx + 1}", "price": f"NT${val:,}"}
                            for idx, val in enumerate(found_prices[:5])
                        ]

                    merged = {
                        "id": tid,
                        "category": target["category"],
                        "name": old_item.get("name") or target["name"],
                        "spec": old_item.get("spec") or title_text,
                        "startPrice": start_price,
                        "variants": variants,
                        "url": target["url"],
                        "matchKeyword": target["keyword"],
                        "updatedAt": now_str,
                    }
                    if "customSpecs" in old_item:
                        merged["customSpecs"] = old_item["customSpecs"]

                    items_by_id[tid] = merged
                    if tid not in ordered_ids:
                        ordered_ids.append(tid)
                    updated_count += 1
                    print(f"  -> 成功：NT${start_price:,} 起 (共找到 {len(found_prices)} 組價位)")
                else:
                    print("  -> 未解析到價格，保留原資料")
            except Exception as e:
                print(f"  -> 抓取失敗 ({e})，保留原資料")

        browser.close()

    final_items = [items_by_id[i] for i in ordered_ids if i in items_by_id]

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "lastSynced": f"爬蟲自動同步 ({now_str})",
        "items": final_items,
    }
    OUTPUT_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"\n完成！共更新 {updated_count} 筆，總計 {len(final_items)} 筆商品寫入 {OUTPUT_PATH}")


if __name__ == "__main__":
    scrape_all()
