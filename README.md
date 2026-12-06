# DuarteLabs AI Automation Suite — 9 High-Speed Apify Actors, n8n Templates & MCP Server

[![Apify Store](https://img.shields.io/badge/Apify_Store-9_Live_Actors-00C853?style=for-the-badge&logo=apify)](https://apify.com/duartelabs)
[![Live Catalog](https://img.shields.io/badge/Live_Catalog-GitHub_Pages-38BDF8?style=for-the-badge)](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/)
[![Free n8n Templates](https://img.shields.io/badge/n8n_Workflows-5_Free_Templates-FF6D5A?style=for-the-badge&logo=n8n)](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/n8n-templates.html)
[![MCP Ready](https://img.shields.io/badge/MCP-Claude_%26_Cursor_Ready-A855F7?style=for-the-badge)](mcp/claude_cursor_mcp_config.json)

Production-grade **HTTP/JSON data Actors on [Apify Store](https://apify.com/duartelabs)** built for **Universal E-Commerce Intelligence** (`Shopify` + `WooCommerce` + `VTEX`), **B2B Hiring Signals & Lead Enrichment** (`Greenhouse` / `Lever` / `Ashby` + WhatsApp + Ad Pixels), **Technical SEO**, and **AI / RAG (`llms.txt`) pipelines** — with **zero headless browser overhead**.

---

## Complete Catalog (9 Public Monetized Actors on Apify Store)

| Category | Apify Actor | Key Capabilities | Pricing (`Pay-Per-Event`) | Guide |
| :--- | :--- | :--- | :---: | :---: |
| **🛍️ E-Commerce** | **[WooCommerce Universal Price & Stock Spy](https://apify.com/duartelabs/woocommerce-universal-price-stock-spy)** | Live prices, `% OFF` discounts, stock, low-stock qty, SKUs, ratings & variations via Store JSON API | `$0.0015 / SKU` | [Guide](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/woocommerce-scraper.html) |
| **🌎 E-Commerce** | **[VTEX Universal Price, Stock & EAN Spy](https://apify.com/duartelabs/vtex-universal-price-stock-spy)** | Live prices, exact unit stock (`availableQuantity`), EAN barcodes & sellers across 3,500+ LATAM/global VTEX stores (Chedraui, Carrefour, Jumbo, Elektra) | `$0.0015 / SKU` | [Guide](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/vtex-scraper.html) |
| **⚡ E-Commerce** | **[Shopify Competitor Price & Stock Spy v1.2](https://apify.com/duartelabs/shopify-competitor-price-stock-spy)** | Full catalogs, multi-variant prices, collections, compare-at `% OFF` & variant stock ratios | `$0.0020 / item` | [Apify](https://apify.com/duartelabs/shopify-competitor-price-stock-spy) |
| **🎯 B2B Signals** | **[ATS Universal Jobs & Hiring Signals Spy](https://apify.com/duartelabs/ats-universal-jobs-hiring-spy)** | Auto-detects **Greenhouse, Lever & Ashby** boards; extracts live roles, salary ranges, remote flags & B2B buying signals (`AI`, `Sales/GTM`, `Executive`) | `$0.0015 / job` | [Guide](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/ats-jobs-scraper.html) |
| **📲 B2B Leads** | **[B2B Lead, WhatsApp & Ad-Pixel Spy v1.2](https://apify.com/duartelabs/b2b-lead-whatsapp-pixel-scraper)** | Verified emails, direct WhatsApp links, Meta/TikTok/Google Ad Pixels, `onlyRunningAds` filter & 6-language outreach icebreaker | `$0.0025 / lead` | [Apify](https://apify.com/duartelabs/b2b-lead-whatsapp-pixel-scraper) |
| **📍 Local Leads** | **[Google Maps Business Email & WhatsApp Enricher](https://apify.com/duartelabs/google-maps-business-email-whatsapp-enricher)** | Turn Google Maps URLs into owner emails, WhatsApp, booking widgets & ad-pixel gaps | `$0.0009 / res` | [Apify](https://apify.com/duartelabs/google-maps-business-email-whatsapp-enricher) |
| **🤖 AI / RAG** | **[Sitemap to `llms.txt`, Markdown & RAG Builder](https://apify.com/duartelabs/sitemap-to-llms-txt-markdown-rag-builder)** | Auto-discover sitemaps, generate standard `/llms.txt` & clean RAG datasets | `$0.0012 / page` | [Apify](https://apify.com/duartelabs/sitemap-to-llms-txt-markdown-rag-builder) |
| **🧠 AI / RAG** | **[Website to Clean Markdown & RAG Chunker](https://apify.com/duartelabs/ai-website-to-markdown-rag-chunker)** | Strip HTML noise, count tokens, extract Q&A pairs & build vector-ready chunks | `$0.0015 / page` | [Apify](https://apify.com/duartelabs/ai-website-to-markdown-rag-chunker) |
| **🔍 Tech SEO** | **[Technical SEO, Schema & Broken Links Auditor](https://apify.com/duartelabs/seo-meta-schema-broken-links-auditor)** | 0–100 SEO score, meta/H1/OpenGraph/JSON-LD validation & 404 link detection | `$0.0009 / page` | [Apify](https://apify.com/duartelabs/seo-meta-schema-broken-links-auditor) |

---

## Free Ready-to-Import n8n Workflows

Download or import any workflow directly in n8n (`Workflows → Import from File`) or browse the [Live n8n Templates Hub](https://adrian1998duarte-lgtm.github.io/duartelabs-ai-automation-suite/n8n-templates.html):

1. [`n8n/n8n_woocommerce_price_drop_monitor.json`](n8n/n8n_woocommerce_price_drop_monitor.json) — Daily WooCommerce Price Drop (`>=15% OFF`) & Out-of-Stock Slack/Telegram Alert
2. [`n8n/n8n_vtex_daily_price_alert_sheets.json`](n8n/n8n_vtex_daily_price_alert_sheets.json) — Daily VTEX LATAM Retail Monitor (Chedraui, Jumbo, Carrefour) → Google Sheets
3. [`n8n/n8n_shopify_competitor_discount_telegram.json`](n8n/n8n_shopify_competitor_discount_telegram.json) — Daily Shopify Competitor Discount (`>=20% OFF`) → Telegram Alert
4. [`n8n/n8n_ats_hiring_signals_b2b_outreach.json`](n8n/n8n_ats_hiring_signals_b2b_outreach.json) — Daily ATS B2B Hiring Signals (Greenhouse, Lever, Ashby) → Clay / Slack / CRM
5. [`n8n/n8n_b2b_leads_whatsapp_crm_pipeline.json`](n8n/n8n_b2b_leads_whatsapp_crm_pipeline.json) — B2B Lead + WhatsApp + Active Ad-Pixel CRM Enricher

---

## Quick Start (Python, Node.js, Claude/Cursor MCP & Clay)

Set your [Apify API Token](https://console.apify.com/settings/integrations) as `APIFY_TOKEN` (never commit tokens):

### Python
```bash
pip install apify-client
export APIFY_TOKEN=your_token        # PowerShell: $env:APIFY_TOKEN="your_token"
python examples/python/run_actor.py woocommerce
```

### Node.js
```bash
npm install apify-client
node examples/node/run-actor.mjs ats
```
Available presets: `woocommerce`, `vtex`, `shopify`, `ats`, `b2b`, `gmaps`, `rag`, `sitemap`, `seo`.

### Claude Desktop / Cursor / Smithery (MCP)
Drop [`mcp/claude_cursor_mcp_config.json`](mcp/claude_cursor_mcp_config.json) into your MCP client settings to unlock all **9 DuarteLabs Actors** directly inside Claude or Cursor.

### Clay.com / Make / Zapier
Use an HTTP POST action to:
```text
POST https://api.apify.com/v2/acts/duartelabs~<actor-name>/run-sync-get-dataset-items?token=YOUR_TOKEN
```

---

## License
MIT — see [LICENSE](LICENSE). Actors execute on Apify Cloud under Apify's transparent pay-per-event billing.
