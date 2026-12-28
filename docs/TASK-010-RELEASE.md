# TASK-010 release readiness

The candidate is the uncommitted TASK-010A through D work on codex/task-010-usability, based on 04335f1. Production approval remains pending an authorized isolated preview and green CI for the exact proposed commit. No preview or staging credentials or authorization were established for this review.

## Deployment parity

| Area | Local result | Hosted effect and configuration |
| --- | --- | --- |
| PostgreSQL and Supabase Auth | The native GoTrue service retained eight idle connections with twelve open allowed. Twelve user reads went from 60 new DB sessions to zero after warmup. | These settings belong to the local GoTrue process. No Vercel app variable or migration applies them to managed Supabase. Verify hosted Auth latency independently. |
| Proxy and server identity | Local symmetric tokens caused a network check in getClaims and another in getUser. | getClaims behavior depends on the hosted signing setup. The validated server user lookup remains. Confirm signing mode and Auth region in the dashboard without copying keys. No signing change required. |
| Request-local reuse | Task GET shares promises inside one read scope. | Ships with the code on Node. Each invocation creates its own scope. Separate requests and mutations still verify through their normal boundaries. |
| Joined membership and organization | A 24-request batch made 162 Auth and REST calls instead of 210 on the same pooled setup. | Ships with the code and uses the existing foreign key through PostgREST and existing RLS. Verify the FK is present and recognized in the preview API schema. No TASK-010 migration. |
| Frontend | Working Notes in primary navigation, pending indicators and less automatic prefetch. Warm Notes took 895 ms unpooled, 344 ms with pooling alone and 345 ms on the pooled final build. | Navigation and feedback changes ship. Hosted latency depends on Auth, regions, load and rendering. The pooled builds showed similar Notes readiness. |
| Concurrent task reads | Optional per-tenant bound after active membership verification. | Leave STYLUS_TASK_READ_CONCURRENCY unset in hosted Preview and Production. If set, it limits each live function instance separately and resets on replacement. No distributed enforcement. |

The tracked Vercel configuration only specifies the daily serverless jobs cron. It does not establish actual regions, Fluid Compute settings, production branch, deployment protection or environment assignments. The Supabase TOML configures local Auth URLs and disables local email confirmation. It does not establish the hosted settings. Confirm those settings with the release owner through the dashboards. The Vercel and Supabase documentation explains these distinctions. [Vercel compute](https://vercel.com/docs/fluid-compute) · [Vercel environment scopes](https://vercel.com/docs/environment-variables) · [Supabase getClaims](https://supabase.com/docs/reference/javascript/auth-getclaims)

## Review of release changes

- Public layout and form changes preserve existing paths. Working Notes uses /notes with its existing query parameters and deep links. The list omits note content. Exact Notes reads still scope to the current organization.
- Workspace entry requires verified identity, active membership and visible organization. An incomplete profile no longer blocks unrelated work. Managers retain existing setup steps and saved drafts. Non-managers cannot edit setup. Only completed profiles contribute structured company context.
- Invitation acceptance continues through the existing database RPC and invited address validation. The application selects the RPC result and enters Home. Settings switching separately revalidates membership, sets the HTTP-only organization cookie and invalidates the layout. RLS still applies.
- The task API validates the requested organization against server-derived context. The read scope caches promises only within that invocation and returns private, no-store responses. The cap counts after authorization, releases capacity on error and returns 429 with Retry-After when enabled. Tests cover organization separation and cleanup. A warm Vercel instance can share its counter across concurrent invocations. Multiple instances cannot enforce a single ceiling. Real instance distribution and user-visible saturation remain unmeasured.
- Marketing retains plugin checks. No new launch flag. The only additional app variable is the optional cap. Leave existing integration and worker settings in place.
- The benchmark and instrumentation under scripts/release are developer commands. The Node preload requires explicit activation, is restricted to loopback timing, and logs allowlisted labels, times and statuses. Vercel and normal app start do not preload it. Native scripts, captures, raw traces, fixtures and credentials stay in ignored QA storage and outside release commits.

## Authorized preview and production procedure

1. Confirm approval for the exact candidate SHA, the preview deployment and its isolated Supabase project. Verify branch/auto-deploy settings before pushing anything. Record the current production deployment ID, build SHA and rollback eligibility.
2. Seed an isolated project with fictional data through the repository fixture workflow with an approved mail sink. Check migration history for parity with the baseline. Check the Vercel Preview variable names and assignments for the preview origin, Supabase URL and publishable key. Scope privileged keys to the server and the isolated project. Set Supabase Auth site and redirect allowlist to the approved preview origin. Confirm private asset buckets, Realtime publication and access policies. Keep provider integrations and background triggers disabled unless individually needed and authorized.
3. Run the repository release suite. In the approved preview validate sign-in and token refresh, new organization entry, incomplete profile resume, invitation creation and acceptance, Notes create/search/deep links, Tasks and task details, Home and workspace switching. Use two organizations and confirm a deep link from the prior organization disappears after switching. Use two clients for Board changes and verify private signed URL authorization and expiry. Use a mail sink for confirmation and invitation behavior and record whether the app provides a link or sends a message.
4. Take cold and warm interactive timings using the same desktop viewport, fictional records, account role and readiness markers as the local report. Include P50/P75/P95, region, request counts and any cold-start effects. Check hosted error and 429 counters if access is approved. Keep the cap unset for this smoke. No public production load testing.
5. After preview passes and the release owner approves production, merge and deploy through the configured process. Confirm the deployment serves the reviewed SHA. Check route and error health, sign-in, tenant selection, cron status and authenticated timing through authorized accounts. Halt for cross-tenant exposure, widespread authentication or media failure, unexpected throttling, or persistent route latency/error regression.

## Rollback

Use the captured previous production deployment for Instant Rollback where eligible. Otherwise revert the release commits and build with the recorded Production configuration. A previous build carries its prior environment. Confirm cron status independently. Verify auth, invitation entry, organization switching expectations, private media and key routes after rollback. No schema reversal or deletion is required. The prior application may again send organizations with incomplete profiles into setup or a waiting screen, including organizations created during the release. Preserve their records and communicate the temporary difference. [Vercel rollback behavior](https://vercel.com/docs/instant-rollback)

## Proposed PR

One PR into main with the following reviewable commits, split by behavior with their tests.

1. Public usability, keyboard and responsive fixes and coverage.
2. Workspace admission, optional setup, organization switching and Notes navigation with authorization tests.
3. Request-local read optimization, joined membership query, optional concurrency setting and isolated performance tooling.
4. Release report and project records.

Include the [UX audit](UX_AUDIT.md), [performance report](PERFORMANCE.md), test and preview evidence, and the rollback procedure in the description. Keep ignored QA content and credentials out of the PR. CI already checks the application and starts its own isolated Supabase demo for the browser suite. Review this exact SHA in CI before promoting.

## Local regression results

Formatting, lint, type checking and all 1,646 automated tests passed, including route contract tests. The local production build passed with isolated configuration. The aggregate verify command passed through tests and stopped at build because its shell lacked required public Supabase environment values. The separate build supplied the isolated values. All 33 browser cases passed across Chromium, Firefox and WebKit at the default timeout using the unchanged 010C production build and real fictional accounts. The database suite passed 1,138 assertions in 30 suites across 53 migrations. The upgrade check passed. No candidate runtime changes were made in 010D. The temporary local services were stopped.

## Open issues

- Hosted preview and actual instance behavior remain unverified. There are no hosted timing comparisons, signed-media, mail-delivery or Realtime results from this review.
- Large-workspace substring search scans under RLS remain a separate query-planning follow-up. Evaluate fixture cardinality and search selectivity before proposing an index.
- Sustained high-concurrency tail latency remains a separate capacity follow-up. The short six-request test window is insufficient to establish steady-state limits.
