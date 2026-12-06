// Run one DuarteLabs Actor with apify-client.
// Usage: node run-actor.mjs <ats|woocommerce|vtex|b2b|gmaps|shopify|rag|seo|sitemap>   (needs APIFY_TOKEN)
import { ApifyClient } from 'apify-client';

const PRESETS = {
  ats: ['duartelabs/ats-universal-jobs-hiring-spy',
    { targets: ['https://boards.greenhouse.io/stripe', 'https://jobs.lever.co/palantir', 'https://jobs.ashbyhq.com/linear'], maxJobsPerCompany: 10 }],
  woocommerce: ['duartelabs/woocommerce-universal-price-stock-spy',
    { storeUrls: ['https://www.nalgene.com', 'https://pine64.com'], maxProductsPerStore: 10, sortBy: 'date_desc' }],
  vtex: ['duartelabs/vtex-universal-price-stock-spy',
    { storeUrls: [{ url: 'https://www.chedraui.com.mx' }, { url: 'https://www.tiendasjumbo.co' }], searchQuery: 'cafe', maxProductsPerStore: 10, reportLanguage: 'auto' }],
  b2b: ['duartelabs/b2b-lead-whatsapp-pixel-scraper',
    { startUrls: [{ url: 'https://www.allbirds.com' }], scanContactPages: true, maxContactPagesPerDomain: 2 }],
  gmaps: ['duartelabs/google-maps-business-email-whatsapp-enricher',
    { businessWebsites: [{ url: 'https://www.allbirds.com' }], scanContactPage: true, reportLanguage: 'en' }],
  shopify: ['duartelabs/shopify-competitor-price-stock-spy',
    { storeUrls: [{ url: 'https://www.allbirds.com' }], maxProductsPerStore: 10, reportLanguage: 'en' }],
  rag: ['duartelabs/ai-website-to-markdown-rag-chunker',
    { targetUrls: [{ url: 'https://apify.com/about' }], chunkSizeTokens: 500, reportLanguage: 'en' }],
  seo: ['duartelabs/seo-meta-schema-broken-links-auditor',
    { targetUrls: [{ url: 'https://apify.com' }], verifyLinksLimit: 8, reportLanguage: 'en' }],
  sitemap: ['duartelabs/sitemap-to-llms-txt-markdown-rag-builder',
    { startUrls: [{ url: 'https://apify.com' }], maxPages: 10 }],
};

const key = process.argv[2];
if (!PRESETS[key]) {
  console.error(`Usage: node run-actor.mjs <${Object.keys(PRESETS).join('|')}>`);
  process.exit(1);
}
if (!process.env.APIFY_TOKEN) {
  console.error('Set the APIFY_TOKEN environment variable first.');
  process.exit(1);
}

const [actorId, input] = PRESETS[key];
const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor(actorId).call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(JSON.stringify(items, null, 2));
