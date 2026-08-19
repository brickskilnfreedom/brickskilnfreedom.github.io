import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the ministry homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Restoring Dignity/);
  assert.match(html, /Bricks Kiln Freedom Ministry/);
  assert.match(html, /https:\/\/gofund\.me\/7a47f985d/);
  assert.doesNotMatch(html, /<form\b/);
  assert.doesNotMatch(html, /Verified figure pending|Official Email Address|Official Phone Number/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
  assert.match(html, /images\/brick-kiln-workers\/brick-kiln-workers-14\.jpeg/);
  assert.doesNotMatch(html, /images\.unsplash\.com|\/og\.png/);
});

test("server-renders a program page", async () => {
  const response = await render("/programs/clean-water");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Clean water/);
  assert.match(html, /How this program will be reported/);
  assert.doesNotMatch(html, /Verified figure pending/);
  assert.match(html, /images\/brick-kiln-workers\/brick-kiln-workers-06\.jpeg/);
  assert.doesNotMatch(html, /images\.unsplash\.com|\/og\.png/);
});
