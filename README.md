# lavatera. — Operations Repo

This repo is the working home for Lavatera's business operations: pricing, packaging, content, and the scripts used to generate reference documents. It exists alongside two live external systems that hold the actual current state of the business — this repo does **not** replace them.

## The three places this work lives

1. **Notion workspace** — the source of truth for pricing, product catalog, content calendar, and open decisions. Connect with:
   ```
   claude mcp add --transport http notion https://mcp.notion.com/mcp
   ```
   Then run `/mcp` to authenticate, and `claude mcp list` to confirm.

2. **Shopify store** (lavatera.shop) — the live product listings, orders, and inventory. Connect via Shopify's MCP endpoint (check your Shopify admin or Shopify's MCP docs for the current URL, since this changes) using the same `claude mcp add --transport http shopify <url>` pattern.

3. **This repo** — build scripts and generated reference documents (Word/Excel/Markdown) that were produced during planning sessions. These are point-in-time exports, not live data. If a number in `outputs/` conflicts with what's in Notion or Shopify, **Notion and Shopify are correct**, not this repo.

## Repo structure

```
lavatera-repo/
├── README.md              ← you are here
├── docs/
│   └── DECISIONS.md        ← running log of key decisions and open flags
├── scripts/                ← generator scripts for the reference documents
│   ├── build_business_state.js
│   ├── build_inventory_sales_tracker.py
│   └── build_brand_bible.js
└── outputs/                ← generated documents (point-in-time, may be stale)
```

## Before doing anything else

Read `docs/DECISIONS.md` first. It has the settled decisions, the open items, and the reasoning behind pricing and packaging choices. Don't re-litigate anything marked settled without being asked.

## Running the scripts

**Node scripts** (`build_business_state.js`, `build_brand_bible.js`):
```
npm install docx
node scripts/build_business_state.js
```

**Python script** (`build_inventory_sales_tracker.py`):
```
pip install openpyxl --break-system-packages
python3 scripts/build_inventory_sales_tracker.py
```

Each script writes its output into the working directory it's run from — move the result into `outputs/` manually, or edit the script's save path.

## What's NOT in this repo

- Product photography (lives in Notion, uploaded directly to product pages)
- Live pricing (source of truth is the Notion Product & Pricing database, not `Lavatera_Pricing.xlsx` in this repo, which was an earlier snapshot)
- Shopify product listings themselves (created live via the Shopify MCP connector, not stored as files here)
