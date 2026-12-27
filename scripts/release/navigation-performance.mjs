import { chromium } from "@playwright/test";
import fs from "node:fs";
import assert from "node:assert/strict";

const baseURL = "http://127.0.0.1:3328";
const demo = JSON.parse(
  fs.readFileSync(".release-qa/demo.json", "utf8").replace(/^\uFEFF/, ""),
);
assert.equal(demo.state, "ready");
assert(["127.0.0.1", "localhost"].includes(new URL(demo.url).hostname));
assert(demo.users[0].email.endsWith("@example.test"));
const b = await chromium.launch();
try {
  const ctx = await b.newContext({
    baseURL,
    viewport: { width: 1440, height: 900 },
    serviceWorkers: "block",
  });
  await ctx.route("**/*", (route) =>
    new URL(route.request().url()).origin === baseURL
      ? route.continue()
      : route.abort(),
  );
  const p = await ctx.newPage();
  await p.goto("/login");
  await p.fill("#email", demo.users[0].email);
  await p.fill("#password", demo.password);
  await p.locator("button[type=submit]").click();
  await p.waitForURL("**/home");
  await ctx.unrouteAll();
  const rows = {};
  function add(key, value) {
    (rows[key] ??= []).push(Math.round(value));
  }
  for (let i = 0; i < 6; i++) {
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    const scripts = new Set();
    let scriptBytes = 0;
    await cdp.send("Network.enable");
    cdp.on("Network.responseReceived", (e) => {
      if (e.type === "Script") scripts.add(e.requestId);
    });
    cdp.on("Network.loadingFinished", (e) => {
      if (scripts.has(e.requestId)) scriptBytes += e.encodedDataLength;
    });
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.goto("/notes");
    await page.locator("#new-working-note").click();
    await page.getByRole("dialog").waitFor();
    const metrics = await page.evaluate(() => {
      const t = performance.getEntriesByType("navigation")[0];
      return {
        firstByte: t.responseStart,
        body: t.responseEnd - t.responseStart,
        dialogReady: performance.now(),
      };
    });
    add("cold.scriptBytes", scriptBytes);
    for (const [k, v] of Object.entries(metrics)) add("cold." + k, v);
    await page.close();
  }
  await p.evaluate(() => {
    window.navElement = document.querySelector(
      'nav[aria-label="Primary navigation"]',
    );
  });
  for (let i = 0; i < 9; i++) {
    for (const [name, path] of [
      ["notes", "/notes"],
      ["tasks", "/tasks"],
      ["home", "/home"],
    ]) {
      await p.waitForTimeout(700);
      const link = p
        .locator(
          (name === "notes" ? "main" : 'nav[aria-label="Primary navigation"]') +
            ' a[href="' +
            path +
            '"]',
        )
        .first();
      await p.evaluate((path) => {
        performance.clearResourceTimings();
        window.result = null;
        document.addEventListener(
          "click",
          () => {
            const start = performance.now(),
              row = {};
            function tick() {
              const now = performance.now() - start;
              const destination = location.pathname === path;
              const ready =
                destination &&
                (path === "/notes"
                  ? document.querySelector("#new-working-note")
                  : document
                      .querySelector("main h1")
                      ?.textContent?.trim()
                      .toLowerCase() === path.slice(1));
              if (
                row.feedback == null &&
                (document.querySelector("a [role=status],main [role=status]") ||
                  ready)
              )
                row.feedback = now;
              if (ready) {
                row.ready = now;
                row.shell = window.navElement?.isConnected;
                window.result = row;
              } else requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          },
          { once: true, capture: true },
        );
      }, path);
      await link.click();
      await p.waitForFunction(() => window.result !== null);
      await p.waitForTimeout(100);
      const result = await p.evaluate((path) => {
        const net = performance
          .getEntriesByType("resource")
          .find(
            (e) => new URL(e.name).pathname === path && e.name.includes("_rsc"),
          );
        return {
          ...window.result,
          ttfb: net?.responseStart - net?.startTime,
          transfer: net?.responseEnd - net?.responseStart,
          bytes: net?.transferSize,
        };
      }, path);
      assert(result.shell, "Navigation shell remounted");
      for (const [k, v] of Object.entries(result))
        if (Number.isFinite(v)) add(name + "." + k, v);
    }
  }
  for (const [key, values] of Object.entries(rows)) {
    values.sort((a, b) => a - b);
    console.log(
      key,
      values.length,
      [0.5, 0.75, 0.95]
        .map((q) => values[Math.ceil(q * values.length) - 1])
        .join("/"),
    );
  }
} finally {
  await b.close();
}
