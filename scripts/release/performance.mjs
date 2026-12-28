// Local-only production benchmark. No hosted origin override.
import fs from "node:fs";
import { chromium } from "@playwright/test";
import { performance } from "node:perf_hooks";
import { cpus, freemem, totalmem } from "node:os";
import assert from "node:assert/strict";

const baseURL = "http://127.0.0.1:3328";
const demo = JSON.parse(
  fs.readFileSync(".release-qa/demo.json", "utf8").replace(/^\uFEFF/, ""),
);
assert.equal(demo.state, "ready");
assert(["127.0.0.1", "localhost"].includes(new URL(demo.url).hostname));
assert(
  demo.users.length === 3 &&
    demo.users.every((u) => u.email.endsWith("@example.test")),
);
const browser = await chromium.launch();
const clients = [];
function cpu() {
  return cpus().reduce(
    ([idle, total], { times }) => [
      idle + times.idle,
      total + Object.values(times).reduce((x, y) => x + y, 0),
    ],
    [0, 0],
  );
}
function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return [50, 75, 95, 99].map((n) =>
    Math.round(sorted[Math.ceil((sorted.length * n) / 100) - 1]),
  );
}
try {
  for (const account of demo.users) {
    const ctx = await browser.newContext({ baseURL, serviceWorkers: "block" });
    await ctx.route("**/*", (route) =>
      new URL(route.request().url()).origin === baseURL
        ? route.continue()
        : route.abort(),
    );
    const page = await ctx.newPage();
    await page.goto("/login");
    await page.fill("#email", account.email);
    await page.fill("#password", demo.password);
    await page.locator("button[type=submit]").click();
    await page.waitForURL("**/home");
    await page.close();
    clients.push(ctx.request);
  }
  const routes = [
    "/notes",
    "/notes?query=decision",
    "/tasks?view=all",
    "/api/tasks/" +
      demo.ids.tasks[1] +
      "/read?kind=detail&organizationId=" +
      demo.organizationId,
  ];
  async function read(client, index) {
    const r = await client.get(baseURL + routes[index], {
      maxRedirects: 0,
      timeout: 30000,
    });
    try {
      if (r.status() !== 200) return false;
      if (index === 3) return (await r.json()).status === "success";
      return (await r.text()).includes(index === 2 ? "Tasks" : "Working Notes");
    } finally {
      await r.dispose();
    }
  }
  for (let i = 0; i < 4; i++)
    assert(
      await read(clients[0], i),
      "Check fictional demo permissions and build",
    );
  for (const concurrency of [1, 3, 6]) {
    let errors = 0,
      peak = 0;
    const times = [],
      perRoute = routes.map(() => []);
    const [idle, total] = cpu(),
      start = Date.now(),
      begin = performance.now();
    await Promise.all(
      Array.from({ length: concurrency }, async (_, worker) => {
        for (let n = worker; n < 24; n += concurrency) {
          const t = performance.now(),
            index = n % routes.length;
          try {
            if (!(await read(clients[n % clients.length], index))) errors++;
          } catch {
            errors++;
          }
          const duration = performance.now() - t;
          peak = Math.max(peak, totalmem() - freemem());
          times.push(duration);
          perRoute[index].push(duration);
        }
      }),
    );
    const seconds = (performance.now() - begin) / 1000,
      [lastIdle, lastTotal] = cpu();
    console.log(
      JSON.stringify({
        start,
        end: Date.now(),
        concurrency,
        errors,
        count: times.length,
        requestsPerSecond: +(times.length / seconds).toFixed(2),
        ms: stats(times),
        routeMedians: perRoute.map((a) => stats(a)[0]),
        hostCpuPercent: Math.round(
          100 * (1 - (lastIdle - idle) / (lastTotal - total)),
        ),
        hostUsedMiB: Math.round(peak / 1048576),
      }),
    );
  }
} finally {
  await browser.close();
}
