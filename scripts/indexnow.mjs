/**
 * IndexNow: tell Bing, Yandex and the other IndexNow engines which pages changed, so they
 * re-crawl now instead of whenever. Bing's index is what ChatGPT search reads.
 *
 *   node scripts/indexnow.mjs                 # every URL in dist/sitemap-*.xml
 *   node scripts/indexnow.mjs /en/pricing/ /  # just these paths
 *
 * Run after a deploy is live: the engines fetch https://octopos.uz/<KEY>.txt to check the key,
 * so the key file (public/<KEY>.txt) must already be on the server. The key is public by design.
 */
import fs from "node:fs";

const HOST = "octopos.uz";
const KEY = "875bb89a76d223b9a2c19cd46c9480be";
const dist = new URL("../dist/", import.meta.url);

const paths = process.argv.slice(2);
const urls = paths.length
  ? paths.map((p) => `https://${HOST}${p.startsWith("/") ? p : "/" + p}`)
  : fs
      .readdirSync(dist)
      .filter((f) => /^sitemap-\d+\.xml$/.test(f))
      .flatMap((f) => [...fs.readFileSync(new URL(f, dist), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

if (!urls.length) {
  console.error("No URLs: run pnpm build first, or pass paths.");
  process.exit(1);
}

// One request takes up to 10,000 URLs.
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted; 403 means the key file isn't live yet.
  console.log(`IndexNow: ${urlList.length} URLs → ${r.status} ${r.statusText}`);
  if (r.status >= 300) process.exit(1);
}
