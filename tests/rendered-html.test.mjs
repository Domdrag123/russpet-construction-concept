import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Russpet concept page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Commercial General Contractor Calgary/);
  assert.match(html, /Commercial construction/);
  assert.match(html, /Built on integrity/);
  assert.match(html, /Design Build/);
  assert.match(html, /Construction Management/);
  assert.match(html, /reception@russpet\.com/);
  assert.match(html, /application\/ld\+json/);
});

test("keeps the prospect preview out of search indexes", async () => {
  const response = await render();
  const html = await response.text();
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /Website concept preview/);
  assert.match(html, /Prepared for Russpet Construction Ltd\./);
});
