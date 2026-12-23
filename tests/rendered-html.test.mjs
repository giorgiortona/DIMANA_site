import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://www.dimana.it${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

/**
 * Il sito si oscura con l'interruttore `SITE_OFFLINE` in `worker/index.ts`.
 * Mentre è attivo il Worker risponde 503 a qualunque rotta, quindi le verifiche
 * sui contenuti non hanno niente da controllare: restano qui, ferme, e tornano
 * attive da sole quando il sito viene rimesso online.
 */
const offline = (await render("/")).status === 503;
const skipWhenOffline = offline ? "sito oscurato (SITE_OFFLINE = true)" : false;

test(
  "blacks out every route while the site is offline",
  { skip: offline ? false : "sito online (SITE_OFFLINE = false)" },
  async () => {
    const paths = ["/", "/privacy", "/cookie-policy", "/robots.txt", "/sitemap.xml"];
    const responses = await Promise.all(paths.map((path) => render(path)));

    for (const [index, response] of responses.entries()) {
      assert.equal(response.status, 503, `${paths[index]} dovrebbe essere oscurata`);
      assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
      assert.match(response.headers.get("cache-control") ?? "", /no-store/);

      const body = await response.text();
      assert.doesNotMatch(body, /Fatti|DIMANA|Informativa privacy/);
    }
  },
);

test("renders the finished DIMANA homepage with canonical metadata", { skip: skipWhenOffline }, async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>DIMANA: siti web, pubblicità con l’AI e soluzioni digitali<\/title>/i,
  );
  assert.match(html, /<h1[^>]*>.*Fatti.*guardare\./);
  assert.match(html, /Pubblicità con l’intelligenza artificiale/);
  assert.match(html, /Più di 10 aziende/);
  for (const site of ["Bagnomaria", "Pizza &amp; Co", "Officine Mandolfo", "AIMANA"]) {
    assert.ok(html.includes(`<h3>${site}</h3>`), `manca il sito ${site}`);
  }
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/cookie-policy"/);
  assert.match(
    html,
    /rel="canonical" href="https:\/\/dimana\.it\/"/i,
  );
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|Codex is working/i,
  );
});

test("renders both legal pages", { skip: skipWhenOffline }, async () => {
  const [privacyResponse, cookieResponse] = await Promise.all([
    render("/privacy"),
    render("/cookie-policy"),
  ]);

  assert.equal(privacyResponse.status, 200);
  const privacyHtml = await privacyResponse.text();
  assert.match(privacyHtml, /Informativa privacy/);
  assert.match(privacyHtml, /Giorgio Ortona/);
  assert.match(privacyHtml, /Leonardo Marra/);
  assert.match(privacyHtml, /Francesco De Riccardis/);
  assert.match(privacyHtml, /info@aimana\.it/);
  assert.doesNotMatch(privacyHtml, /da completare|partita IVA/i);
  assert.equal(cookieResponse.status, 200);
  assert.match(await cookieResponse.text(), /Cookie policy/);
});

test("publishes crawlable robots and sitemap routes", { skip: skipWhenOffline }, async () => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    render("/robots.txt"),
    render("/sitemap.xml"),
  ]);

  assert.equal(robotsResponse.status, 200);
  assert.match(
    await robotsResponse.text(),
    /Sitemap: https:\/\/dimana\.it\/sitemap\.xml/,
  );
  assert.equal(sitemapResponse.status, 200);
  assert.match(
    await sitemapResponse.text(),
    /https:\/\/dimana\.it\/privacy/,
  );
});
