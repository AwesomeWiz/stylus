# TASK-010C performance report

27 December 2026 · Windows, Node 24, production Next build, fictional data only.
See the [prior measurements](UX_VERIFICATION.md) and [onboarding policy](ONBOARDING_UX.md).

## Decision

Keep Working Notes in primary navigation. The large delay here came from remote identity checks backed by an Auth process that discarded every idle database connection. The regression could be reproduced without changing navigation or mounting an editor. Local pooling accounts for most of the measured gain. The application patch independently reduces request fan-out. Neither this patch nor this benchmark changes a hosted provider's pool.

| Change | Evidence and consequence |
| --- | --- |
| Native Auth max 12 open and 8 idle connections, previously unlimited open and zero idle | Twelve sequential verified user reads opened 60 new Postgres sessions before and zero after warmup. Durations 264–474 ms fell to 4–9 ms. This is isolated service configuration, independent of repository defaults. |
| Fetch the active membership and visible organization through the existing FK in one PostgREST read | Removes one sequential REST request per membership lookup. The selected user and active-row filters, RLS on both tables and application checks remain. Hidden or mismatched organization fails closed. The standalone membership helper still verifies explicit selections afresh. |
| Share verified identity and current organization promises for one task read handler | The task detail GET called the session and membership loaders repeatedly outside the React render cache. A single GET previously made four Auth reads including the proxy, two membership reads and two organization reads. It now makes two Auth reads and one joined membership read. Pooled single-client median detail API time went from 50 to 33 ms. Layout data and browser identity are never used as authorization. |
| Optional per-organization task read concurrency | A single detail interaction can start independent detail, provenance, execution and comment work. Set STYLUS_TASK_READ_CONCURRENCY to a positive integer to reject excess simultaneous reads with 429 and Retry-After. Disabled by default. Counts apply only within one server instance after membership verification. No queue, credential cache or billing. |

## Reproduction

Use a separate clean checkout, a disposable local database, and a fresh ignored QA directory. Keep local service credentials and the demo manifest private. Avoid a shell inheriting hosted variables. The scripts deliberately use port 3328 on IPv4 loopback and a ready fictional demo. They require no external accounts.

1. Run `npm ci`, `npm run db:start` and `npx --no-install playwright install chromium`. Use a new local stack with all migrations applied. Follow [development](DEVELOPMENT.md) and the repository demo seed. Never reset an existing database for a benchmark.
2. In the local process environment set NEXT_PUBLIC_SITE_URL to http://127.0.0.1:3328, NEXT_PUBLIC_SUPABASE_URL to http://127.0.0.1:54321, and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY and SUPABASE_SERVICE_ROLE_KEY to the local values. Keep server secrets out of the browser. Seed once with `npm run demo:seed -- --confirm-demo-memory` for this fictional fixture only. Reuse its ready manifest for comparisons.
3. Run `npm run build`, then from the root run `node --require ./scripts/release/performance-server.cjs node_modules/next/dist/bin/next start apps/web -H 127.0.0.1 -p 3328`. The optional Node preload emits allowlisted paths, start times, HTTP status and durations only. Separate application and service logs can contain private data. Do not publish raw logs or traces.
4. In another local terminal run `node scripts/release/navigation-performance.mjs`, followed by `node scripts/release/performance.mjs`. Run sequentially without other builds. The former checks shell persistence and prints nearest-rank P50/P75/P95. The latter reports P50/P75/P95/P99, errors, throughput and host samples. Investigate any errors before using timings. Repeat after changing just one variable.
5. For database counters, sample pg_stat_database for the isolated database every 200 ms during each window. Compare sessions, numbackends, xact_commit, blks_hit and blks_read to max_connections. The local meter used one connection. Record query plans under the authenticated role and fictional user's claims. Retain only timings, counts, plan nodes and index names. Do not emit parameter values.

Docker was unavailable here. The existing ignored .release-qa/native directory supplied Postgres 19, GoTrue v2.200.0 with a Windows listener adaptation, PostgREST 13.0.8 and a loopback gateway. The tools, databases, local keys and bootstrap adaptations are machine-local. See [environment notes](UX_VERIFICATION.md). A new checkout should use local Supabase above. Its default pooling and token signing may differ.

To restart the existing isolated Windows fixture, from .release-qa/native run each long-lived command separately. Start `node database.cjs` (55443), then `node services.cjs auth` (55445), `node services.cjs rest` (55444, add node_modules/@embedded-postgres/windows-x64/native/bin to PATH) and `node gateway.cjs` (54321). Set GOTRUE_DB_MAX_POOL_SIZE=12 and GOTRUE_DB_MAX_IDLE_POOL_SIZE=8 in the Auth process for the pooled runs. Omit both for the original configuration. Check the actual limits in the startup log. Use the local ignored seed.env while its keys are valid. Do not rerun migrations on this initialized cluster. Restart only Auth between pool comparisons, then sign in again. This adapter has no persistent object bytes or Realtime service. Stop the dedicated processes after testing and shut down Postgres with pg_ctl stop -D data. The example pool numbers describe a test, not a recommended fleet-wide setting.

## Browser and server measurements

All times below are ms. The 010B history for opening Tasks, task detail and Notes was 1887 → 1382, 2431 → 1917 and 850 → 1366. Tab and search mutation times had dropped to 3. Using the same old script on unchanged 010B, three medians were 1438, 1936 and 1361. Tab and search feedback were 2 and 3. On the pooled final build those medians were 841, 131 and 835, with feedback at 2 and 3. Its polling and frame wait overstate completion. For example, pooled Notes was reported at 846 on the old script and ready around 344 with a frame observer. Keep the old series separate.

In the new test, a capture-phase click starts a frame loop. The first frame with a status or destination approximates feedback. Ready requires the expected path and destination heading or Notes creation button. This does not establish paint on physical hardware. There are nine alternating warm visits each from Home to Notes, then Tasks, then Home. Cold means six fresh tabs with browser cache disabled, existing authentication and a running server. It includes opening the editor, and excludes server startup. These are synthetic samples, insufficient for a field INP claim.

| Measurement | 010B original pool | 010B bounded pool | 010C bounded pool |
| --- | --- | --- | --- |
| Warm Notes ready | 895 / 1028 / 1098 | 344 / 345 / 376 | 345 / 345 / 374 |
| Warm Tasks ready | 895 / 903 / 1012 | 344 / 345 / 375 | 345 / 349 / 426 |
| Warm Home ready | 832 / 948 / 1112 | 330 / 343 / 349 | 345 / 345 / 362 |
| Notes feedback | 12 / 12 / 13 | 11 / 11 / 12 | 11 / 12 / 13 |
| Notes RSC first byte | 394 / 498 / 710 | 21 / 25 / 32 | 24 / 25 / 35 |
| Notes RSC remaining response | 383 / 423 / 431 | 28 / 30 / 44 | 25 / 28 / 32 |
| Cold Notes first byte | 820 / 1098 / 1303 | 73 / 95 / 269 | 66 / 74 / 265 |
| Cold Notes through open dialog | 1321 / 1462 / 1892 | 401 / 585 / 608 | 417 / 444 / 657 |

The final warm and cold medians meet the provisional local targets. Comparing the two pooled builds alone shows no material navigation speedup. The small differences can reflect host load. Cold navigation without pooling missed the 1 s target.

### What consumed the time

A representative original Notes request finished on the server at 819. The first Auth lookup started at +3 and took 380. The second started at +391 and took 400. Membership, organization and Notes REST calls took 4, 5 and 5. In a pooled request on the original build the corresponding values were 4, 7, 4, 3 and 4 within 46 total. A final pooled request finished in 49 with Auth at +6 and +21 for 4 and 8, joined membership at +32 for 7 and Notes at +41 for 5. Values rounded. HTTP spans include network and service work. Streamed responses can send initial bytes before server rendering finishes. The body interval includes that work. Timings overlap and should not be summed across layers.

The proxy's getClaims call went to Auth with the local symmetric signing setup. getUser performs the validated server identity lookup. Both boundaries remain. No cookie, client header or unverified session replaces validation. The workspace layout loads notifications and plugins concurrently on entry. Warm Notes had no such calls and retained the original navigation DOM element. Server Components share the React request cache. The task GET now uses a separate AsyncLocalStorage scope for read composition only. Server actions and switches do not inherit it. No private response is cached across requests.

Notes opens with 25 title rows at most and a 26th cursor sentinel, no content column and no editor data request. The warm RSC transfer stayed around 2391 bytes. The cold browser received about 250424 encoded script bytes in both original and final runs. Median Notes script execution on the comparable three-pass traces was 21 and 19 ms. Search and local editor operations did not explain hundreds of milliseconds. Navigation placement is unchanged. No visible evidence of full shell remounts, an expensive editor startup or a list large enough to justify virtualization. About 300 ms still separates a fast RSC response from destination availability on warm transitions. This requires framework/render investigation. The traces do not isolate React commits, Suspense scheduling, hydration or exact middleware CPU. No React production profiling build was used. We did not change loading animations to mask that interval.

Raw local artifacts are under .release-qa. c-base, c-pool and c-final contain trace.json and perf.json. navBase, navPooled and navFinal logs contain frame summaries. probeServer and cpost contain server timelines. The first exploratory instrumentation attempt had an invalid response hook. The reported runs used the corrected headers event.
The baseline and final traces had long event dispatches up to 108 and 82 ms across the entire sequence. These are event durations, not an INP distribution. Median search completion on the old harness was 726 then 59 ms. A separate switch back to the original workspace took 153 ms. The foreign note was unavailable until the switch back.

## Concurrent load

Three real fictional accounts, one seeded organization, 24 reads per level equally divided between Notes list, title search, All tasks and a task detail API GET. One warmup per route before each sweep. Closed-loop concurrency is outstanding requests, not distinct people. Each account is reused twice at level six. All page requests here were direct GETs, not interactive client navigations. Timing includes reading the response. Browser context clients retained real sign-in cookies and rejected redirects. The script checked expected page text and successful API payloads. The optional cap was unset.

| Build and pool | Concurrent | P50 | P75 | P95 | P99 | Requests/s | Host CPU % | Host used MiB | Peak DB connections |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 010B original | 1 | 821 | 1295 | 1693 | 1742 | 0.97 | 65 | 6844 | 9 |
| 010B original | 3 | 987 | 1139 | 1809 | 1860 | 2.57 | 93 | 6896 | 10 |
| 010B original | 6 | 1411 | 1596 | 2393 | 2505 | 3.10 | 99 | 6886 | 11 |
| 010B pooled | 1 | 51 | 58 | 64 | 90 | 18.34 | 55 | 6779 | 12 |
| 010B pooled | 3 | 115 | 122 | 142 | 144 | 25.34 | 70 | 6790 | 12 |
| 010B pooled | 6 | 215 | 225 | 240 | 242 | 27.33 | 64 | 6789 | 12 |
| 010C pooled | 1 | 50 | 57 | 67 | 70 | 19.80 | 54 | 6379 | 10 |
| 010C pooled | 3 | 114 | 126 | 137 | 139 | 27.03 | 68 | 6395 | 10 |
| 010C pooled | 6 | 214 | 253 | 429 | 440 | 24.89 | 80 | 6430 | 13 |
| 010C repeat | 1 | 43 | 50 | 60 | 72 | 22.80 | 56 | 6740 | 13 |
| 010C repeat | 3 | 102 | 111 | 133 | 142 | 29.75 | 68 | 6746 | 13 |
| 010C repeat | 6 | 190 | 229 | 266 | 266 | 30.09 | 72 | 6789 | 13 |

No errors in 288 measured requests. Nearest-rank P99 here is the maximum of only 24 observations. Peak sampled database occupancy was 13 of 100, with no observed exhaustion. Polling can miss short peaks. In the original run the three measurement windows recorded approximately 296, 298 and 298 new database sessions. The pooled baseline recorded zero, the final run zero, zero and three. DB statistics can lag short windows. The original one-client window recorded 108161 buffer hits and zero physical block reads. The comparable pooled final window recorded 1798 hits and zero reads. Counters include other service activity and sampler queries.

Each original or pooled baseline batch had 210 Auth and REST responses including 60 user, 30 membership and 30 organization reads. Each final batch had 162 responses including 48 user, 24 membership and no standalone organization reads. The mixed load still showed tail variability at six. It would be inaccurate to promise higher aggregate throughput from the code changes. The host counters include the browser driver, database, other processes and OS. Different sampling windows, optional diagnostics overhead and background work make CPU and memory indicative only. See coldPool, warmPool, postPool and repeatPool logs and corresponding sampled JSON under the ignored QA directory. No external throughput, saturation limit or concurrent user capacity is inferred.

## Database and hosted scaling

- **Notes.** EXPLAIN ANALYZE with buffers under authenticated RLS used notes_recent_idx on the small fixture (0.72 ms), memberships_active_user_idx (0.09 ms) and organizations_pkey (0.31 ms). In an isolated rolled-back transaction, insert 5000 titled observations of 560 characters each into the fictional organization, analyze Notes, switch to its authenticated owner and repeat the list query seven times. The index returned 26 recent rows in 0.60 ms median. A missing substring and a common word scanned 5002 rows with roughly 10457 shared block hits in 78 and 92 ms respectively. Keyset pagination bounds response size but does not bound substring search cost. Evaluate trigram indexing for selective terms and RLS plan costs on realistic tenant distributions before adding an extension. The common word still matches almost every row. No migration justified by this one small test.
- **Workspace and API.** Identity is validated before the active tenant read. Request reuse removes duplicated lookups but does not combine separate requests. Home attention, plugin and notification queries still add work. The task API bounds query length and comment pages. Large task collections still need server-side payload and browser profiling before changing pagination. Monitor per-route percentiles, per-tenant request volume and failures without user identifiers in benchmark logs.
- **Connections.** Budget Auth, REST, worker and admin connections together across replicas. Leave headroom for maintenance. Track new sessions per second, active backends, wait events, pool checkout times and CPU. Keep connection reuse local to infrastructure. Never reuse authorization results between users. The measured Auth setting is not applied to a hosted service by this change.
- **Storage and Boards.** Next server actions allow up to 11 MB. Board images are bounded at 10 MiB and Reel uploads at 100 MiB. Board entities and votes have 32 and 16 KiB body limits. Board operation batches cap at 200. These checks do not cap cumulative storage, bandwidth, document size or simultaneous editors. Measure large-board hydration, signed asset fan-out, change delivery and tenant storage growth separately.
- **Background work.** Persisted claims, leases, concurrency groups, retries and worker broker limits exist. Monitor oldest queued age, worker availability and per-tenant backlog. Keep optional heavy work out of foreground requests. External provider calls, integration refresh and AI workloads were excluded. Provider throttling and usage/pricing records alone do not impose tenant-wide budgets. Add operator-controlled quotas and fair scheduling only with workload and capacity evidence.
- **Abuse protection.** The local Auth configuration permits test signups. Verify hosted sign-in, signup and refresh limits at the provider and ingress. The new read cap protects downstream work in one instance only. It does not protect Auth or coordinate replicas. No universal workspace request ledger, storage allowance or distributed rate limit was established. Prefer existing ingress and database controls if measurements justify them. No hosted restrictions or new services were added.

## Verification boundaries

The production build, lint, type checking, formatting and full test command passed. The total was 1546 web tests across 270 files, 36 worker tests and 64 demo tests. All 33 Playwright cases passed at the normal timeout across Chromium, Firefox and WebKit. The isolated database suite passed 1138 assertions over 30 suites and 53 migrations. The upgrade test passed. The new tests cover concurrent request separation, rejected identity reads, the joined tenant selection, task read limit isolation and release after errors, and environment validation. There are no wall-clock assertions in functional tests.

The local Auth probe verified refresh and user identity. A separate loopback instance issued a three-second token. Auth returned 200 before expiry, 403 after expiry, then 200 for refresh and 200 for the same identity. This exercises provider expiry, not every browser refresh race. Browser checks covered a real multiple-membership switch and forbidden foreign note access. Local email was auto-confirmed. No real messages, external integrations, signed Storage delivery, Realtime replication or production traffic were exercised. Use an approved preview stack with a mail sink and isolated provider accounts for those checks.
