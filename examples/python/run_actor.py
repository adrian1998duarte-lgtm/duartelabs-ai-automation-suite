"""Run one DuarteLabs Actor with apify-client.

Usage:  python run_actor.py <ats|woocommerce|vtex|b2b|gmaps|shopify|rag|seo|sitemap>
Needs the APIFY_TOKEN environment variable.
"""
import os
import sys

from apify_client import ApifyClient

PRESETS = {
    "ats": ("duartelabs/ats-universal-jobs-hiring-spy",
            {"targets": ["https://boards.greenhouse.io/stripe", "https://jobs.lever.co/palantir", "https://jobs.ashbyhq.com/linear"], "maxJobsPerCompany": 10}),
    "woocommerce": ("duartelabs/woocommerce-universal-price-stock-spy",
                    {"storeUrls": ["https://www.nalgene.com", "https://pine64.com"], "maxProductsPerStore": 10, "sortBy": "date_desc"}),
    "vtex": ("duartelabs/vtex-universal-price-stock-spy",
             {"storeUrls": [{"url": "https://www.chedraui.com.mx"}, {"url": "https://www.tiendasjumbo.co"}], "searchQuery": "cafe", "maxProductsPerStore": 10, "reportLanguage": "auto"}),
    "b2b": ("duartelabs/b2b-lead-whatsapp-pixel-scraper",
            {"startUrls": [{"url": "https://www.allbirds.com"}], "scanContactPages": True, "maxContactPagesPerDomain": 2}),
    "gmaps": ("duartelabs/google-maps-business-email-whatsapp-enricher",
              {"businessWebsites": [{"url": "https://www.allbirds.com"}], "scanContactPage": True, "reportLanguage": "en"}),
    "shopify": ("duartelabs/shopify-competitor-price-stock-spy",
                {"storeUrls": [{"url": "https://www.allbirds.com"}], "maxProductsPerStore": 10, "reportLanguage": "en"}),
    "rag": ("duartelabs/ai-website-to-markdown-rag-chunker",
            {"targetUrls": [{"url": "https://apify.com/about"}], "chunkSizeTokens": 500, "reportLanguage": "en"}),
    "seo": ("duartelabs/seo-meta-schema-broken-links-auditor",
            {"targetUrls": [{"url": "https://apify.com"}], "verifyLinksLimit": 8, "reportLanguage": "en"}),
    "sitemap": ("duartelabs/sitemap-to-llms-txt-markdown-rag-builder",
                {"startUrls": [{"url": "https://apify.com"}], "maxPages": 10}),
}

if len(sys.argv) != 2 or sys.argv[1] not in PRESETS:
    sys.exit("Usage: python run_actor.py <" + "|".join(PRESETS) + ">")

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

actor_id, run_input = PRESETS[sys.argv[1]]
client = ApifyClient(token)
run = client.actor(actor_id).call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
