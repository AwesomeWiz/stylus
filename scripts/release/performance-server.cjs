// Optional local preload for a production Next server. Never emit headers,
// bodies, query strings, identities, credentials or arbitrary path segments.
const { subscribe } = require("node:diagnostics_channel");
const { performance } = require("node:perf_hooks");
const starts = new WeakMap();
const requests = new WeakMap();
function report(kind, start, status) {
  console.log(
    JSON.stringify({
      kind,
      start: Math.round(performance.timeOrigin + start),
      ms: +(performance.now() - start).toFixed(2),
      status,
    }),
  );
}
subscribe("http.server.request.start", ({ request, response }) => {
  const path = request.url.split("?")[0];
  const kind =
    path === "/notes"
      ? "notes"
      : path === "/tasks"
        ? "tasks"
        : /^\/api\/tasks\/[^/]+\/read$/.test(path)
          ? "task-read"
          : null;
  if (kind && request.socket.localAddress === "127.0.0.1")
    requests.set(response, { kind, start: performance.now() });
});
subscribe("http.server.response.finish", ({ response }) => {
  const row = requests.get(response);
  if (row) report(row.kind, row.start, response?.statusCode);
});
subscribe("undici:request:create", ({ request }) => {
  if (request.origin !== "http://127.0.0.1:54321") return;
  const path = request.path.split("?")[0];
  const known = [
    "/auth/v1/user",
    "/auth/v1/token",
    "/rest/v1/memberships",
    "/rest/v1/organizations",
    "/rest/v1/notes",
    "/rest/v1/tasks",
  ];
  if (known.includes(path))
    starts.set(request, { kind: path, start: performance.now() });
});
subscribe("undici:request:headers", ({ request, response }) => {
  const row = starts.get(request);
  if (row) report(row.kind, row.start, response?.statusCode);
});
