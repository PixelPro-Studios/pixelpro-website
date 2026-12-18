// IndexNow ping (Bing, Yandex and others share it): tells search engines which pages are new or changed.
// Reads the live sitemap and submits every URL in it. Run: node scripts/indexnow.mjs
// The key is public by design: it must be served at https://www.pixelprostudios.sg/<key>.txt (public/<key>.txt).
const HOST = "www.pixelprostudios.sg";
const KEY = "79266ca853b65c84a9b0f325a7ebb8c8";

const keyRes = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`Key file not live yet at https://${HOST}/${KEY}.txt (status ${keyRes.status}). Deploy first.`);
  process.exit(1);
}

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) {
  console.error("No URLs found in the sitemap.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
// 200 = received, 202 = received and key check pending; anything else is a problem.
console.log(`IndexNow: submitted ${urlList.length} URLs, response ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
