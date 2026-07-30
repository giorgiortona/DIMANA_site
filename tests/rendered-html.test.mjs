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

test("renders the finished DIMANA homepage with canonical metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>DIMANA — Siti web, gestionali e soluzioni informatiche<\/title>/i,
  );
  assert.match(html, /Idee ambiziose\./);
  assert.match(html, /Scopri lo studio/);
  assert.doesNotMatch(html, /Pizza &amp; Co|href="#progetti"/);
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

test("renders both legal pages", async () => {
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

test("publishes crawlable robots and sitemap routes", async () => {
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
