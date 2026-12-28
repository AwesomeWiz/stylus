# Stylus — Codex Task Queue

# Current

## TASK-010 dependency remediation

Updated the two pinned research parsers and the affected transitive packages
without overrides. Live full and production-only npm audits after npm ci
reported zero findings. The [dependency report](docs/TASK-010-DEPENDENCIES.md)
records the advisory paths and verification. Hosted preview remains a release gate.

## TASK-010D release readiness, 27 December 2026

The [release assessment](docs/TASK-010-RELEASE.md) records deployment parity,
authorization review, regression evidence and rollback steps. Candidate awaits
approved preview and exact-commit CI. No runtime, migration or hosted
configuration changes in 010D. Keep the instance-local task cap unset on hosted
deployments pending evidence. Hosted service checks, large tenant search and
sustained tail latency remain open.

## TASK-010C performance verification, 27 December 2026

Local verification passed on codex/task-010-usability. The [performance report](docs/PERFORMANCE.md)
separates Auth connection pooling from the application changes. Warm Working
Notes readiness measured 895 ms before pooling, 344 ms with pooling alone and
345 ms after the patch. A 24-read batch went from 210 to 162 Auth and REST
requests. The application keeps proxy and server validation, joins the current
membership with its organization and scopes task GET reuse to one request.
Per-organization concurrent task read limits are optional and per instance.

Passed 1,646 automated tests, 1,138 database assertions, the upgrade check,
33 browser cases, production build, lint, type checking and formatting.
Remaining work includes hosted service verification, larger tenant search plans
and sustained tail latency under load. No hosted setting, schema or deployment
changed. Local QA services were stopped.

## Product usability review, 27 December 2026

TASK-010 remains partially verified on codex/task-010-usability.
See [audit](docs/UX_AUDIT.md), [onboarding](docs/ONBOARDING_UX.md)
and [verification](docs/UX_VERIFICATION.md). The server admits active organization
members independently of company profile completion. Setup is resumable.
Working Notes is in primary navigation. Settings supports membership switching.
Local fictional accounts exercised signup, owner, returning, invited member,
viewer and multiple memberships. Database isolation and upgrade checks passed.
All 1,642 tests and 33 browser cases passed. The signed-in cases also passed
at the default timeout. Lint, types, formatting and the production build passed.
Open issues include variable route latency and verification of hosted-only
services, email delivery, signed media and Realtime. No deployment or new migration.

## Public landing release route contract

Track the exact page and workspace inventories and the public/private session
decisions. The authenticated release smoke enters through `/` and checks the
resulting Home route.

## Landing page media containment and text entrances

Keep the walkthrough images within their reserved frame, separate the daily
execution screenshots and animate the rendered headline lines. The landing
browser suite covers image and frame bounds, sticky release, single selection,
responsive layout changes, reduced motion and static navigation.

## Product narrative and signup confirmation

Full-canvas Boards media, scroll walkthrough, feature discovery and confirmation
recovery verified locally. Hosted template, redirect and SMTP verification
remain pending. See PROJECT_STATE.md and docs/SELF_HOSTING.md.

## Public landing page — verified locally

Serve the product walkthrough at `/` and the authenticated workspace at `/home`.
The route inventory covers both public product pages and the private Home.
The Boards demo follows its linked card from the workshop notes to the original task.
The responsive preview, source-evidence link, motion and open-source entry
points have local production-browser coverage. See PROJECT_STATE.md for build,
browser and session verification.

## Public product SEO — 2026-11-17

Expose static `/about` with explicit public metadata and a single-page sitemap;
preserve root/login/signup/private noindex and workspace authorization. Focused
SEO and session-route coverage passes. Verify build and deploy before requesting
indexing for `/about`; do not submit private `/` as a public landing page.

## REDESIGN-009 — #23 semantic Board entry assertion repair

Fix the duplicate raw-main selector with a semantic main landmark and count
accessible page headings through the streaming overlap. Keep route, heading,
authentication and error assertions; use no sleeps, timeout increases, skips or
error filters. The shared entry helper is covered by a real-browser fixture
that retains both DOM mains/headings while hiding the completed loading status.
Chromium/Firefox/WebKit regression checks pass. Native full authenticated smoke
at the new exact candidate is pending; #21 is prior-candidate evidence. Preserve
the separate uncommitted Apache audit and original main checkout changes.

## REDESIGN-009 — Engineering acceptance PASS; manual publication gates open

Native `release-machine-ci` #21 succeeds at exact CI-tested release candidate
`5c99aaea122338556d96703f0b32e90b6de4ed83`. All required pipeline steps pass:
fresh install/53 migrations, 30 SQL/RLS suites / 1,138 assertions, upgrade, actual
Auth/JWT role checks, worker/web/demo tests, security/static checks, builds, all
nine Chromium/Firefox/WebKit browser cases and complete guarded demo cleanup with
unchanged baselines and no seeded tenant/Auth/Storage orphans. Exact run and gate
evidence are recorded in docs/RELEASE_AUDIT.md. No completed phase is reopened.

READY TO MAKE PUBLIC: NO. Maintainer checks remain for supported-host signup/
organization/onboarding, physical NVDA, live GitHub security/branch/reviewer
settings, historical author/privacy review, distribution/service legal duties
and applicable public Google OAuth verification. Publication is not authorized.
No future feature work starts. The documentation-only acceptance commit `cdd2238`
and final documentation reconciliation follow the tested runtime SHA. Prepare a
draft release PR into main, preserving all original-checkout changes. Main is an
ancestor, the merge preview is conflict-free, and no release execution inputs
change. Audit all remote refs/history: repository visibility is already public;
historical privacy and the old independent open-source licensing branch remain
explicit review items, not silently deleted. Require a full native run at the
actual main merge SHA after any separately authorized merge. No hosted access,
agents, automatic merge, tag or visibility change.

# Earlier verification records

## REDESIGN-009 — Inventory transport and complete round-trip verification

Repair native preflight #12's plain-array/agent-envelope mismatch, not just the
downstream `[0]`. Validate transport errors, nonempty catalog coverage, complete
tenant rows/keys/provenance and control/Auth/Storage baselines. Keep legitimate
empty asset/absence results distinct from missing data. Execute actual round-trip
and Auth-smoke source in strict SQL tests; use directory RPCs for team reads and
database-generated task IDs. Preserve exact cleanup and idempotent known smoke
inventory reconciliation. All 63 demo tests, seven release-helper tests, lint,
typechecks and 30 SQL suites / 1,138 assertions pass. No production grants/RLS/
migrations, hosted access or dependency changes.

Diagnostic branch `cci/preflight/demo-seed-20261116-a` is fast-forwarded to
`eeab04337322438985d8e6c6845aa3517350b194`. Real seed/verification/cleanup/baseline
comparison remains pending the complete native run. CLI/v3 triggering returns
404; owner manual native execution is requested. No round-trip PASS until all
real Supabase phases succeed; full release gates remain required afterward.

Native #15 at `eeab043` passed inventory and baseline capture but exposed the
error-only Auth logout contract. The logout validator is now explicit and leaves
inventory data requirements intact. Complete-controller coverage now uses actual
installed Auth/Storage SDKs over synthetic HTTP; 64 demo plus seven helper tests
pass. Both builds, formatting/190 links, secret and workflow checks pass. A new
native diagnostic must finish seed, verification, exact cleanup and baseline
comparison before this task or release acceptance can close.

## REDESIGN-009 — Complete demo-seed privilege and round-trip repair

Continue from `e5fe80e`; audit every seed/cleanup operation. Use OWNER invitation
and teammate acceptance, existing guarded research service RPCs instead of
administrative SQL writes, and exact private-image identity/hash cleanup. Keep
all production grants/RLS/migrations unchanged. Full actual-source seed/cleanup
contract coverage passes twice under all 53 migrations with synthetic transport;
19 demo tests and 30 SQL suites / 1,138 assertions pass. Full web/worker tests,
lint/typechecks/builds, upgrade, formatting/links and license checks pass. Real fresh Supabase
round-trip, Auth/JWT/browser and the complete exact native release run remain
required. The new CI round-trip checks repeatability, exact absence and an
unchanged pre-existing control, and adds no relaxed release gate.

CircleCI log reads work, but explicit native trigger returns 404 and cancellation
403. The initial diagnostic predates final local hardening; the final 009 candidate
must run `release-machine-ci`. Compatibility workflow results do not close this task. No hosted writes,
local Docker/virtualization, agents, merge/tag/publication or release PASS.

## REDESIGN-009 — Demo exact-organization verification

Fix only the seed's 42501 verification boundary from `227c7cf`: use the signed-in
fictional owner's RLS path, keep Auth administration separate, and share exact
organization UUID/name/creator checks with guarded cleanup. Owner login precedes
the cleanup ownership read; inventory and account-ID gates and the existing atomic
deletion RPC remain. Thirteen focused demo/cleanup tests and thirteen organization
RLS assertions pass; full isolated SQL passes 30 suites / 1,138 assertions.
Lint/typechecks, formatting/links, secret scan and diff checks pass.
No production grants/RLS/migration, dependency or lockfile change. Full live seed
and remaining release acceptance await the next exact candidate on CircleCI.

## REDESIGN-009 — Fresh Supabase SQL test role leakage

Repair test/harness boundaries only. The old isolated bootstrap's blanket table
grant to service_role masked direct fixture lookups and inspection under that
role in seven suites. Without it, all reported native failures reproduce under
the same postgres connection and transaction semantics. Preserve original RPC
roles, all existing assertions, explicit integration grants and production RLS.
Seven focused suites and the complete stricter SQL gate pass: 30 suites / 1,134
assertions / 53 migrations; upgrade passes. Actual direct-read denials for eight
internal tables, administrator restoration and explicit integration access have
permanent regressions. No production/application/migration or CI runtime change.
The owner reports the native Docker setup and migration gate already passed at
`06ecb41`; the new candidate must complete native SQL and all remaining release
gates on CircleCI. No hosted database or Windows virtualization changes.

## REDESIGN-009 — Direct CircleCI machine release pipeline

Add `.circleci/config.yml` as an alternate CI path: one Ubuntu 24.04 machine job,
direct Docker socket, pinned Node, deterministic clean install, all static/
security/runtime/SQL/upgrade/build/browser gates and explicit local cleanup.
Verify exact checkout, fresh volumes, complete migration ledger and administrative
fixture role before pgTAP. Reuse fictional seeding and add actual Auth JWT role
checks with public-key sessions. Keep GitHub Actions intact; no experimental
Supabase runtime, hosted backend, provider credentials or SQL/RLS weakening.
Official CircleCI validation, seven local helper tests, YAML/Bash/reference and
simulated failure/cleanup checks, lint and typechecks pass. Actual machine execution is
pending user configuration of `.circleci/config.yml` instead of compatibility
execution of the GitHub workflow. No release gate is waived.

## REDESIGN-009.1 — Supabase startup diagnostics follow-up

Remote failure diagnosis remains open. Preserve startup stdout/stderr in an
ignored private file and print sanitized output on failure with the original
nonzero exit status. Report runner identity/platform/tool versions, only the
presence of native settings, and bounded artifact-host reachability. The pinned
2.115.0 top-level command is legacy Docker despite the step name; no native PASS
is claimed. The next exact candidate must run the full CircleCI workflow to
establish the actual failure before any runtime/version/root workaround.
Local log-redaction, workflow/Bash/exit-status checks, lint and typechecks pass;
dependencies, lockfile and application build inputs remain unchanged.

## REDESIGN-009.1 — Worker model metadata portability follow-up

Local verification passes: 22 media tests, 36 full worker tests, worker typecheck
and build. Normalize Windows/POSIX separators for filename-only transcript model
metadata while preserving the full native execution path. CircleCI must validate
the new candidate; dependencies, lockfile and release gates remain unchanged.

## REDESIGN-009 — Open-source and public release hardening

LOCAL VALIDATION VERIFIED / RELEASE GATES OPEN on
`codex/redesign-009-release-hardening` from exact `72b990e`.
Main agent only, sequential runners, feature freeze. AGPL-3.0-only, fresh security/
RLS/dependency/provenance review, reproducible CI/self-hosting, fictional demo/media,
public docs, accessible error pages and bounded measured performance fixes.
Initial checklist: docs/RELEASE_CHECKLIST.md. No merge/push/tag/publication.

Isolated SQL passes 30 suites / 1,115 assertions over 53 migrations; pre-008 upgrade
preserves work and authorized edits. A real broad-Board-grant defect was confirmed
read-only on the hosted backend. Forward correction `20261115000100` is applied
with owner authorization. The additional populated-tenant deletion repair
`20261115000200` is separately approved and applied. All 53 hosted versions and
Board column/RPC checks match. No previously applied migration was rewritten.

Final four-engine smoke (12), authenticated responsive (64) and detailed Board
interaction/upload/persistence checks pass. Actual Task comparison and large
Board samples, media provenance and manual QA limits are in RELEASE_AUDIT/MEDIA.
The original populated-tenant cleanup failure is repaired. Guarded exact-ID cleanup
verifies all 1,096 demo rows, one organization, three accounts and four private
image assets absent. Approved non-demo aggregate counts match before/after; no
existing-content fingerprint is claimed. No AI/provider was invoked. Task-only
credentials are removed and placeholder configuration restored.
Final runtime passes 267 web files / 1,531 tests and 32 worker tests; lint,
typechecks, production builds, SQL/upgrade, license inventory, formatting, links
and redacted tree/history scans pass. Seven documented moderate dev-only audit
findings remain, with zero high/critical findings. Fresh-clone install, example
configuration without optional services, typechecks/builds and eight four-engine
public checks pass without inherited modules/env/build output. The final handoff
records the exact candidate SHA. Native authenticated setup and remote CI remain
open; no public-release gate is waived.

Owner instruction on 2026-11-15: do not require local Docker/Supabase or enable
WSL/Virtual Machine Platform after a boot failure. Full local authenticated
Supabase clean-install checks remain pending; independent isolated SQL/CI and all
other work continue without weakening the release gates. Remote CI cannot be
claimed verified without an authorized push and an actual run.

## REDESIGN-008 — Integrations & Context Bridge

PASS / ACCEPTANCE CLOSED by REDESIGN-008.1 on `codex/redesign-008-integrations`,
implementation `2bb3bed`, clean feature base `6ce67b9`. The owner's closure brief
records live GitHub, Drive and Calendar QA as passed; provider QA is not repeated
for SQL fixture/documentation changes.
GitHub organization installation/repository selection; private Google Drive and
Calendar; shared bounded external references; explicit recoverable Calendar
creation only. Reuse canonical entity authority and trusted plugin host, keep
Core/tenant/user boundaries, optional self-host setup and zero new AI/Boards work.
See docs/INTEGRATIONS.md and PROJECT_STATE.md for plan and verification limits.
Main agent only, no merge/push. Both additive migrations remain unchanged and all
51 ledger versions match; no new migration. All 29 SQL/RLS suites pass 1,018
assertions in isolated PostgreSQL with real pgcrypto and no privilege aliases.
Ask Council catalog/type/enum and tenant-scoping fixtures, competitor plugin/
catalog inspection setup and worker temporary-ID access are repaired, preserving
all original assertions and adding two denial checks. Baseline reproduces the
original defects. Hosted focused suites pass 35/23/23 and integration 54, with
rollback; integration cache counts now scope their own fixture connection.
Real Supabase JWT smoke (13), browser component matrix and authenticated optional-
configuration checks from implementation remain valid.
The corrected full web run passes 264 files / 1,512 tests; worker tests pass 32.
Lint, both typechecks and final worker/web production build pass. Final browser
checks pass; isolated accounts/organizations/credentials and helpers are cleaned.
Formatting, links, secret/artifact scans and diff review pass (56 scoped files).
Closure re-runs 92 focused integration web tests, lint, both typechecks and the
worker/web production build. Full web/worker runtime suites are not repeated for
SQL-only repairs. No provider/application/RLS changes, credentials or QA artifacts
are committed. REDESIGN-009 is ready to plan but has not started.

Placement cursor stability follow-up: COMPLETE / VERIFIED. Fixed dual-tone,
screen-space app cursor replaces native placement cursors; Image Escape/chooser
cancellation restores Select. Focused tests: 32 pass. Prolonged light/dark Chrome
hover, zoom/drag/theme/reset checks, lint, web typecheck and build pass. No database
changes, subagents, merge or push; prior Tasks styling work remains preserved.

Tasks navigation styling follow-up: COMPLETE / VERIFIED. Milestones shares the
Tasks view-link renderer, without text underline; only the active view has the
Stylus indicator. Existing Tasks tests (19), lint, web typecheck and build pass.

## Final interaction and metadata polish (post-REDESIGN-007)

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Same dedicated branch from `f1d83a044de4871e1e1da46ca2efcce5688fba58`.
Only placement cues/cursors, bounded drag creation, image thumbnail staging,
new Shape defaults and meaningful page titles. No schema changes or new phase.
See PROJECT_STATE and docs/BOARDS.md. Main agent only; no merge/push.
Affected coverage is 396 tests, with the corrected upload-flow file included in
a passing 35-test final rerun. Eleven component-browser flow groups, twelve zoom/
theme samples, responsive/touch-style checks and five production Next title
checks pass. Lint, worker/web typecheck, production build and scoped delivery
checks pass. No database/dependency changes or hosted writes. Image drag sizing,
other entity names and manual target-environment checks remain explicit limits.

## REDESIGN-007 - Core execution and startup essentials

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Approved baseline `6afe70c7ffa07b61187ebc8eefd304318de02fba`, dedicated
`codex/redesign-007-core-execution` branch. See docs/CORE_EXECUTION.md for the
audit, bounded implementation plan and Goals deferral. Main agent only;
sequential runners, no new AI, merge or push. The explicit continuation adds only
shared selects and bounded Board menu/Delete/native-card visual fixes; all other
generic editor contracts remain frozen. Final complete web validation passes
252 files / 1,409 tests on the corrected final tree. Related SQL: 13 suites /
455 assertions; hosted/browser, 192 initial plus 96 changed-control responsive
cases, lint, worker/web typecheck and production build pass. Exact task fixtures,
accounts and helpers are cleaned up. All 49 migration versions and unchanged
applied hashes are verified. See PROJECT_STATE for performance/manual QA limits.
REDESIGN-008 is not started; no merge or push.

## REDESIGN-006 - Startup growth and learning workflow

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Approved exact baseline `82d854afca2f2a91162c70a5b6bf37694c0f857a`;
branch `codex/redesign-006-growth-learning`. See PROJECT_STATE and
docs/GROWTH_LEARNING.md for the domain mapping, delivered workflow and limits.
Four reviewed development migrations are applied; all 46 ledger versions match.
Hosted workflow/security/recovery and 144 responsive cases plus 64 targeted
repeats pass. The single full web run covered 1,330 tests: 1,328 passed; two stale
inventory expectations were corrected and the final focused nine tests pass.
All failures are resolved. Thirteen SQL suites / 527 assertions, lint, worker/web
typecheck and final production web build pass. Exact isolated data/accounts and
helpers are cleaned up. No merge, push, new AI execution, automatic Memory or
generic Board change. Main agent only, sequential runners; next phase not started.

## REDESIGN-005 - Native Stylus entities in Boards

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Approved exact baseline `8236b471592023faf6aa3b0136344071f7c93bcf`, dedicated
branch `codex/redesign-005-native-board-entities`. Public reference/provider/open/
create contracts, six initial adapters, native UI and durable explicit conversion
recovery are implemented. Three forward migrations are applied; all 42 ledger
versions match. Hosted persistence/isolation/recovery, all six canonical openers,
four conversions, native editor integrations and 16 responsive cases pass.
Full web: **227 files / 1,292 tests**; actual SQL: **246 assertions**.
Lint, worker/web typecheck, production web build and scoped delivery checks pass.
Exact isolated records/accounts and helpers are cleaned up. Performance probes
show no repeatable native-resolution regression; small-sample/NVDA/other-engine
limits are explicit in PROJECT_STATE. No AI, automatic Knowledge promotion,
generic editor redesign, subagents, merge or push. The current approved
REDESIGN-006 scope is recorded above.

## REDESIGN-004.3.3 — Voting, Section presentation and visual color picker

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Dedicated branch from `1e7b8a1e3d41744603ad715bd924dc16e33b2d38`. Visible
voting, read-only Section presentation and visual color controls are delivered.
Both reviewed forward migrations are applied; all 39 ledger versions match.
Real hosted lifecycle/security/concurrency, two-user UI, failure recovery, color
persistence, live presentation, VIEWER/touch and 16 responsive cases pass. Private
authorized read transport avoids delaying mutation actions. Full web suite:
**220 files / 1,266 tests**; Board SQL: **201 assertions**. Lint/typecheck/build
and final scoped delivery checks pass. Exact fixtures/helpers are cleaned up.
Pick from Board/native OS/NVDA/other-engine limits are documented. Generic Board
scope is frozen and 005 is ready for a separately approved task, not started.
Main agent only; no merge or push. See PROJECT_STATE and docs/BOARDS.md.

## REDESIGN-004.3.2 — Boards UI and input polish

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Continued from `9e678586dd34b87dcd1e8fcc0712fc8aad0ffd58` on the requested
task branch. Fonts/Properties/controls, Group insertion/extraction, links,
natural input and View polish are verified. Added Group-child drill-in preserves
selection/Properties/Layers, locks and ownership. Native QA also corrected CSS
frame layer order and Space-pan object dragging. Full web **211 files / 1,206
tests**, lint/typecheck/production build and scoped final checks pass. Real
authenticated input/persistence, two-theme six-width QA, 72-phase production
comparison per build and targeted performance/font checks pass; measured limits
remain documented. Exact hosted fixtures were removed and absence verified.
Main agent only, sequential; no schema/dependency change, merge/push or
REDESIGN-005. See PROJECT_STATE and docs/BOARDS.md.

---

## REDESIGN-004.3.1 — Large Board performance hardening

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Dedicated branch starts exactly at `2d767aa2bb743eed5497e2427304eebe12526d54`.
Reproduced React/host/SVG, remount, typography-default and browser layout/paint
costs are reduced with stable events, local projections and retained/contained
Layers. All 72 before/final-after phases are recorded at 200/300/500 objects;
initial-render/marquee limits remain explicit. Full web 205 files / 1,150 tests,
focused Board 40 / 225, lint/typecheck/build and 68 final browser checks pass.
The full single-worker rerun resolves an initial default-worker test timeout
without altering assertions or timeouts. Exact hosted fixtures and checked local
helpers were cleaned up. No schema changes, feature redesign, REDESIGN-005,
subagents, merge or push. See PROJECT_STATE and [Boards](docs/BOARDS.md).

---

## REDESIGN-004.3 — Boards interaction and creative usability

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Dedicated branch starts at `eff9568c4b39c3ebffdd4abf33ab35afa667c7a0`.
Desktop docks/bottom tools, stable drag and Group selection, direct Layers,
typography, guides/snapping, Alt copies, reactions, reversible thread resolution,
local search and Section focus pass local and real authenticated verification.
Two reviewed forward migrations are applied to the explicitly task-authorized
backend. Full web: 202 files / 1,142 tests; Board coverage: 37 / 217; pgTAP: 138.
Lint/typecheck/build and production browser QA pass. Exact isolated hosted fixtures
were removed. See PROJECT_STATE for measured performance/browser limits. Main
agent only; no merge/push or REDESIGN-005 implementation.

---

## REDESIGN-004.2 — Boards stabilization and UX polish

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

The existing task branch/worktree continues from
`f6fdf51882b299d24e538d385ae311e05b797043`. The owner authorized the configured
Stylus backend for this development task; both reviewed missing Boards
migrations are applied and real authenticated persistence passes. Rollback/error
handling, Shift/marquee selection, context menus, Properties, Layers,
Sections/Groups UX, clipboard/shortcuts/help, grid and card previews are
implemented. Full web tests (192 files / 1,104 tests), lint/typecheck and 93
isolated pgTAP assertions pass. Production responsive/keyboard/browser QA and
scoped fixture cleanup pass. The two-theme eight-width matrix found and
corrected desktop card breakpoints; the final targeted 18 card/preview checks
pass without browser exceptions. See PROJECT_STATE and
[environment findings](docs/BOARDS_ENVIRONMENT.md). No merge/push or 005.

---

## REDESIGN-004.1 — Brand identity, typography and premium auth

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Branch `codex/redesign-004-1-brand-auth`, starting at
`f4571e28cb6325406abe4fcc2afb97a91ddf08e5`, in its own worktree. Main agent only.
Cobalt/warm-neutral shared tokens, self-hosted licensed Geist and approved
blue–coral logo variants establish the final identity. Full-height procedural
CSS tiles and one content card replace the auth SVG; bounded local depth/tilt/
light/shadow settle with no idle rendering. Mobile/reduced-motion stay static.
Redundant subtext is removed while auth behavior and helpful state copy remain.
Only exact public font/license paths bypass the session proxy. No database,
Board/task business logic, Marketing workflows, worker or dependency changes.

Full web tests (188 files / 1,070 tests), focused brand/auth/routing/contrast,
lint/typecheck/build, 142 auth browser checks and 16 shared-surface fixture smoke
checks pass. See PROJECT_STATE and [Brand](docs/BRAND.md) for measurements and
limits. No merge/push; REDESIGN-005 remains unstarted.

---

## REDESIGN-004 - Boards V2 foundation

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Branch `codex/redesign-004-boards-v2`, starting exactly at
`d211d878793b60abb2598460a0feaf1f9baf5c9f`, in its own worktree. Main agent only.
Boards retains its URLs, adds real list metadata and seven native templates, and
opens an immersive BoardShell with vertical tools, named Shapes, selection,
Sections/Groups, atomic manipulation, private image editing, safe manual links,
shared Inspector/Comments/outline slot, viewport navigation and scoped shortcuts.
Two forward migrations protect parent/lock/template invariants and bounded atomic
operations. Initial canvas reads exclude comments/signing; deferred reads freshly
check tenant/board access. Realtime identity, colors, cursors and local history
remain; conflicting failed saves require reload. No native entity integrations,
conversion, votes/reactions, AI, memory promotion, worker changes or 005 execution.

Full web tests (186 files / 1,063 tests), focused tests (24 / 149), 93 board
pgTAP assertions, web lint/typecheck/build and 70 fixture browser checks pass.
See [Boards](docs/BOARDS.md) and PROJECT_STATE for verification and explicit local
PostgreSQL/browser limits. No merge/push; hosted transport/NVDA checks remain
separate target-environment acceptance.

---

## REDESIGN-003.1 — Auth visual identity and interactive artwork

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Branch `codex/redesign-003-1-auth-visual-identity`, starting exactly at
`d9f481d119a7d4f517d428bd3b4a6473bf38e444`, in its own worktree. Main agent only.
Login/signup replace workflow cards with original, server-rendered abstract SVG,
scoped light/dark palettes, finite desktop parallax and a soft local line reveal.
Tablet is static/reduced; mobile is form-first with a small static brand accent.
Reduced motion/coarse pointers/hidden tabs reset and disable movement. Artwork is
decorative with no tab stop, state/data dependency, network artwork or persistence.
Existing forms, actions, validation, redirects and return-path security remain.

Focused auth tests pass (5 files / 24 tests), as do full web tests (179 files /
1,006 tests), web lint/typecheck/build, scoped formatting and diff/secret/artifact
checks. Production browser QA passes 260 checks across 32 public login/signup
cases in both themes at all requested widths plus 1920px, including keyboard,
pointer/reveal, reduced motion, contrast and form stability. The declared login
client JS chunk union grows by 3,149 raw / 928 locally gzipped bytes; short local
pointer probes observed no Long Task entries. These are scoped observations,
not a live-provider or broad device-performance guarantee. See PROJECT_STATE for
measurement boundaries and manual NVDA limitations. No normal work-surface,
database, worker, dependency or auth-logic changes; no merge/push or automatic 004.

---

## REDESIGN-003 — Home and Tasks V2

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Branch `codex/redesign-003-home-tasks`, starting from accepted REDESIGN-002
`17ade235eabfe142ee536267e1a3d88da736942a`, in its own worktree. Main agent only.
Home has a bounded, ranked/deduplicated attention list, meaningful enabled-Marketing
continuations, small recent activity and a role-aware task-create entry. All Home
timestamps reuse browser-local Intl presentation.

Tasks has primary/More views, progressive filters and removable active state,
compact textual-status rows and URL-controlled responsive detail. Direct task
selection is authorized independently of visible rows. Initial list payload has
no descriptions or comment bodies; detail and bounded comments load separately
with tenant/task checks, local retry and stale-response protection. Existing
mutation, lifecycle, archive and deadline rules remain.

Total-list product pagination is deliberately deferred: summary transport batches
preserve complete search/filter semantics without silently capping the workspace.
Comments display 50 per cursor batch. See PROJECT_STATE for the structural query
inventory, browser fixture scope and remaining live/NVDA acceptance. Final web
suite passes (177 files / 997 tests), as do focused tests, web lint/typecheck/build,
scoped formatting and diff/secret/artifact checks. Headless Chrome passes 132
actual-component fixture checks across both themes and all seven target widths,
including keyboard/modal focus and comment-post focus retention. These mocked
read boundaries do not substitute for live authorization/latency or manual NVDA.
No DB/worker/dependency/AI changes, no merge/push and no automatic REDESIGN-004.

---

## REDESIGN-002 — App Shell, Navigation, Auth and Foundational Performance

Status: COMPLETE / VERIFIED / READY FOR USER-MANAGED REVIEW

Branch `codex/redesign-002-shell-auth-performance`, isolated worktree
`.worktrees/redesign-002-shell-auth-performance`, starting at accepted spec commit
`0deddae882c589f3e26be6e2af6017bbca273e83` (includes fetched `origin/main`).

The `(workspace)` route group owns one persistent AppShell without changing
URLs. Pages retain server context/role/plugin checks. Sidebar uses Next Link,
five-destination V2 IA, a device-local collapse preference and accessible names/
tooltips. The topbar is compact and opaque; inert global search is removed.
Settings/Marketing/Apps supply paths to every relocated destination. Login/signup
have a truthful desktop showcase and form-first smaller-screen composition.

Routine Core gates read only onboarding completion/current step; full company
loaders remain for actual consumers and direct onboarding edits. The selected
membership is validated without reselecting it; read-only composition reuses
React request context. Explicit membership authorization remains uncached and
mutations still resolve server context per request. Layout owns initial plugin
and notification reads; summaries refresh through a tenant/recipient-derived
read action when opened and shell metadata refreshes on window focus.

The board editor remains outside the workspace route group on its existing
AppShell pending REDESIGN-004. Marketing/Workers retain their existing
incomplete-onboarding access behavior. No Home/Task content, task detail/comments,
board mechanics, AI contract, worker, schema or RLS changes are included.

Verification passes: full web suite 174 files / 969 tests, repository lint,
worker/web typechecks, standard worker/web production builds, scoped formatting,
route/diff checks and secret/local-artifact review. The explicit 1200px desktop
breakpoint is rechecked with eight affected UI tests, targeted lint and a final
web production build. Headless Chrome passes 28 public-auth cases across both
themes and 320/390/430/768/1199/1200/1440px, including real Tab order, form bounds,
overflow, heading/autocomplete semantics and reduced-motion preference. No
uncaught browser errors occurred; desktop/mobile screenshots were inspected.

No dependency/lockfile, worker/shared runtime, DB, RLS or AI contract changed.
Worker tests/DB migration tests are not applicable. Required next manual gates
are signed-in shell transition/responsive acceptance, production request/latency
traces and NVDA; they are not claimed as performed. No merge/push or automatic 003.

---

## REDESIGN-001 — Stylus V2 Product Experience Foundation

Status: COMPLETE / DOCUMENTATION VERIFIED / IMPLEMENTATION NOT STARTED

Scope is planning/specification only. Main agent only; no production code,
database, dependency, worker or AI contract changes. Branch:
`codex/redesign-001-v2-foundation`, worktree
`.worktrees/redesign-001-v2-foundation`, baseline freshly fetched `origin/main`
`5b7e76a0fe6a4e80f17e14c04b119a84b43668a9`.

Deliverables: [canonical V2 experience](docs/STYLUS_V2_PRODUCT_EXPERIENCE.md),
aligned DESIGN_SYSTEM/UI_PATTERNS, status/roadmap updates and ADR-040. The spec
accounts for all 30 page routes, five distinct design references, BoardShell,
Boards P0/P1/P2, existing workflow/security boundaries, all ten performance
hypotheses and a measurement plan without invented timing.

Acceptance: documentation-only diff, complete route/link inventory, scoped
formatting and whitespace checks, relevant existing checks recorded accurately;
commit only the seven task Markdown files. No merge/push or automatic 002.

Verification passes: seven-file scoped Prettier, 30 page routes, three retained
non-page entrypoints, 16 local links, 38 sections, ten hypothesis verdicts,
repository lint, worker/web typechecks and six focused existing test files /
23 tests. Diff/whitespace review passes; production source and database are
unchanged. Full suite/build/database checks are not applicable to prose-only
work. Production timing, NVDA and browser visual acceptance remain future
implementation gates; no benchmark results are invented.

### Follow-up redesign queue — 002 complete; later tasks not started

| Task | Scope | Gate |
| --- | --- | --- |
| REDESIGN-002 | Baseline measurement; shared V2 primitives; persistent workspace shell, Link navigation, five global entries with discoverable landing links; two-column auth; narrow setup gate, render-only context deduplication and loading feedback; remove inert search | Preserve all current URLs, setup/invitation/role/plugin checks; no new schema, search backend, task drawer, board mechanics or AI/business behavior |
| REDESIGN-003 | Home attention/timezones; Tasks toolbar/views/right detail and lazy comments | Preserve lifecycle, deadlines, 14-day archive and authorization; initial list excludes comment bodies |
| REDESIGN-004 | Boards foundation: immersive editor, toolbar/shapes, sections, images, selection/group/alignment/layers/lock, zoom/minimap and templates | Private assets, Realtime and local history intact; no Marketing-private Core imports |
| REDESIGN-005 | Public native entity references/conversion, voting/reactions and comments refinement; selection-intelligence foundations | P0 integration before optional P1 breadth; new AI execution/storyboard scope requires explicit inclusion |
| REDESIGN-006 | Marketing local shell, workflow Studio, advisory Ask Council and output/history hierarchy | TASK-015/016/020 calls/context/versions unchanged |
| REDESIGN-007 | Research/Competitors, Campaigns and secondary Marketing including Performance/human briefs | Preserve exact evidence, immutable observations and scoped canonical relations |
| REDESIGN-008 | Settings consolidation and advanced/internal presentation | Preserve member-read versus manager-mutation distinctions and old URLs |
| REDESIGN-009 | Full performance profiling, responsive, keyboard/NVDA and release QA | Measured acceptance and all relevant verification, not speculative optimization |

Exact boundaries, dependency adjustments and acceptance are in sections 37–38
of the canonical spec. Existing task records below retain their historical
statuses; duplicated older planned entries are not authorization to redo work.

---

## Final Production Polish

Status: FINAL DESIGN REFINEMENT VERIFIED / FINAL VISUAL QA READY

The production-polish pass establishes `#0D98BA` as the canonical brand token,
uses the approved Stylus mark in auth/shell/icon metadata, adds hydration-safe
persisted Light/Dark/System appearance, and replaces the Settings placeholder
with real account, organization, team and OWNER-only danger-zone controls.

Team last-sign-in is projected through a server-only Supabase Auth Admin client
only after OWNER/ADMIN authorization. Organization deletion uses exact-name
confirmation, server-derived tenant identity, an OWNER-only transactional RPC,
and exact private Storage inventory/cleanup; it preserves member auth accounts.

Whiteboard collaborator membership uses slow-changing Realtime Presence and
explicitly unions the authoritative local member before deduplicating by user.
High-frequency cursors use throttled Realtime Broadcast on the same private,
organization-and-board-qualified channel. Broadcast carries only session and
bounded flow coordinates; display identity, role and deterministic color come
from authorized Presence plus the server-projected member directory.
The shared Marketing record editor now uses responsive dialogs. Creative
Council, Strategic Review and Ask Council share centralized Lucide specialist
visual metadata and readable substantive typography; their workflows, RBAC,
AI call counts and provenance are unchanged.

Forward migrations: `20260825002010_final_production_polish.sql` and corrective
`20260825002020_fix_whiteboard_realtime_collaboration.sql`. The correction
allows both Presence and Broadcast during private-channel authorization and
removes the payload predicate that Realtime could not evaluate at channel join.

Focused verification passes 17 files / 64 tests. Complete verification passes
161 web files / 912 tests and 5 worker files / 32 tests (166 files / 944 tests
total), repository lint, both TypeScript checks, both production builds, scoped
formatting, migration contracts and audit with zero vulnerabilities. The linked
dry run reports only the production-polish migration pending and applies
nothing. Repository-wide Prettier still reports 139 pre-existing files outside
this diff; they were deliberately not normalized. Docker/Podman and an in-app
browser session are unavailable, so local pgTAP and automated screenshot QA
remain unavailable; the new pgTAP suite is ready for hosted execution.

Whiteboard-correction verification passes the complete web suite (163 files /
921 tests), repository lint, web typecheck, production build, scoped formatting
and migration contracts. The linked dry run reports only `02020` pending and
applies nothing. Hosted two-user Presence/cursor QA remains required after that
migration is applied.

The final design refinement replaces placeholder Home content with a real
permission-aware operating dashboard, strengthens shared typography/spacing
and form controls, introduces centralized editorial pastel surfaces for light
and dark themes, and improves reading rhythm across the densest core and
Marketing screens. `#0D98BA` remains canonical; light primary actions use an
accessible darker derived surface with white text.

Whiteboard collaborators now share one deterministic active-set allocation
across avatars, cursors and labels using eight perceptually separated families.
Duplicate sessions consume one identity, preferred collisions resolve to unused
families, and existing assignments stay stable through ordinary joins/leaves.
No Realtime, RLS, database or migration contract changed. The complete web
suite passes 164 files / 928 tests; final browser visual QA remains manual
because no browser session is available to Codex.

The release-gate correction keeps team last-sign-in retrieval server-authorized
for OWNER/ADMIN and moves only timestamp presentation into a small
hydration-safe client boundary. Native `Intl` formatting follows each viewer's
browser/system timezone and daylight-saving rules without a database change.

Repository onboarding is consolidated in a detailed root `README.md` covering
the implemented Core and Marketing system, architecture, setup, environment
boundaries, verification, deployment and links to canonical documentation.

---

## TASK-020 — Ask Council

Status: CONTEXT RELEVANCE FIX VERIFIED / HOSTED RETEST PENDING

TASK-020 adds the bounded `/apps/marketing/council` advisory workspace. A
server-derived organization/actor context and controlled intent feed a
deterministic versioned route to one to three approved specialists, followed by
exactly one synthesis on full success. All calls use ModelGateway at the logical
`BALANCED` tier; the hard request maximum is four calls and 55 seconds.

Context selection is explicit-first and bounded: canonical Company context, two
existing Research Reports with six exact EVID references, four existing
Performance Learnings, one exact Reel Brief, one exact Strategic Review and six
prior messages inside 32,000 characters. Models receive only safe per-request
reference labels; real artifact UUIDs persist separately in immutable,
same-organization provenance.

Conversation messages, turn routing/context versions, specialist results,
context references and AI-run linkage are durable and immutable. OWNER, ADMIN
and MEMBER execute; VIEWER reads only. Specialist failure deterministically
fails the turn without synthesis, and synthesis failure creates no assistant
answer. Ask Council performs no Create, Strategic Review, Research, performance
derivation, memory, arbitrary-tool, job or Web Agency side effect.

Forward migration: `20260825002000_ask_council.sql`. Final local verification
passes 8 focused files / 46 tests, 153 web files / 883 tests and 5 worker files /
32 tests (158 files / 915 tests total), plus formatting, lint, both typechecks,
both production builds, migration contracts and audit with zero
vulnerabilities. The linked dry run reports only the TASK-020 migration
pending and applies nothing. Docker/Podman is unavailable, so the 35-assertion
pgTAP suite remains a hosted database check. Hosted acceptance remains before
merge readiness.

Hosted acceptance found that automatic Research selection used the literal
follow-up question, accepted one weak substring overlap and then preferred
recency. The corrective
`marketing-ask-council-research-relevance-v2` selector uses exact meaningful
concepts from the current question or the most recent bounded user turn,
requires at least two meaningful matches, ignores generic Marketing/Research/
Reel terms, fails closed to zero automatic reports and deduplicates report and
evidence identities. Explicit report attachments remain authoritative. The fix
adds zero model calls and requires no migration. Focused correction coverage
passes 8 files / 52 tests and the complete web suite passes 153 files / 889
tests. Lint, web typecheck, scoped formatting, the web production build and diff
checks pass. Hosted retest remains before merge readiness.

---

# Completed

## TASK-016 — Creative Council Expansion

Status: COMPLETE / MERGED

The exact five-stage Strategic Review and its Creative Judge manual-QA
correction are merged. TASK-017 does not alter or automatically invoke it.

---

## TASK-012 — Windows Worker

Status: COMPLETE / READY FOR MANUAL QA

Phase: 9

Implemented scope:

- optional Node.js/TypeScript Windows worker in `apps/worker`
- OWNER/ADMIN one-time 15-minute pairing and revocation on `/workers`
- SHA-256-only pairing and durable credential persistence
- bounded Next.js broker with server-only service credential, size/rate limits
- organization/capability-scoped atomic EXTERNAL_WORKER claims
- lease renewal, progress, cancellation, timeout, failure/retry and completion
- conservative single-job polling with transient backoff and graceful shutdown
- static handler registry and harmless `core.test.worker-echo`
- user-local Windows config with no service-role or human credential
- 22-assertion database security/lifecycle suite plus application/worker tests
- no FFmpeg, browser, transcription, Ollama or domain workload
- final verification: formatting, lint, both typechecks, 100 files/428 tests,
  both production builds, linked schema lint and zero production audit findings
- linked dry run: only `20260825001200_windows_workers.sql` pending; unapplied
- local Docker/Podman unavailable, so hosted pgTAP/manual QA remain required

Manual-QA hardening:

- worker action state/type moved out of the `use server` module so Next.js 16
  can load `/workers`; boundary and action behavior regressions added
- corrective verification: formatting, lint, both typechecks, 101 files/434
  tests and both production builds passed; no migration required
- pairing broker manual-QA fix: narrowly bypass human-session redirects for
  `/api/worker/*`, enforce JSON failures, harden non-JSON client handling and add
  an explicit transient-feedback pairing-code copy control
- pairing corrective verification: formatting, lint, both typechecks, 102
  files/444 tests and both production builds passed; no migration required

---

## TASK-011 — Heavy Job Infrastructure

Status: COMPLETE

Implemented scope:

- organization-scoped durable PostgreSQL jobs with controlled lifecycle
- trusted static Core/plugin registry with Zod input/output contracts
- server-derived enqueue context, plugin enablement and queue/idempotency limits
- atomic `SKIP LOCKED` claims, leases, heartbeats and concurrency-group locks
- deterministic bounded retry/backoff, stale recovery and dead-letter retention
- cooperative cancellation, timeouts, bounded progress/results and safe errors
- replaceable DATABASE/SERVERLESS/EXTERNAL_WORKER execution classes
- real database-native `core.test.echo` handler for hosted Supabase Cron
- generic server-only executor contract and deterministic test adapter
- protected `/jobs` operational UI with role-aware cancel/retry controls
- organization RLS, worker-only lifecycle grants and pgTAP coverage
- no domain workloads, Edge Function, Redis, VPS or Windows worker

Manual-QA hardening:

- job queue, schedule, cancellation and retry buttons explicitly submit their
  Server Action forms; regression coverage protects the form boundary
- forward migration `20260825001110_fix_job_enqueue.sql` repairs PostgreSQL
  enum typing in the durable enqueue insert; real-path pgTAP and safe
  persistence diagnostics cover the hosted failure
- the same migration repairs the database processor's `smallint` progress call;
  linked dry run confirms it is the sole pending migration and hosted lifecycle
  QA remains required

---

## TASK-010 — Company Knowledge and Memory

Status: COMPLETE

Implemented scope includes canonical Company Knowledge composition, explicit
provenance-aware durable memory, bounded deterministic retrieval, lifecycle
controls, a trusted AI context boundary, organization/domain isolation and the
company-only `/memory` workspace.

## TASK-008 — Plugin Framework

Status: COMPLETE

Implemented scope includes trusted static plugin registration, organization
enablement, capabilities, navigation, events, route guards, safe metadata-only
AI extension declarations and the development example plugin.

---

## TASK-007 — Whiteboard Collaboration

Status: COMPLETE

Implemented scope includes board-scoped Realtime, private Presence, comments,
mentions, activity, bounded collaborative history, team invitations and the
final comment/copy usability refinements. Team dates render with an explicit
locale and timezone so server and browser hydration remains deterministic.

---

## TASK-005 — Reminders, Notifications and Activity

Status: COMPLETE / READY FOR MANUAL QA

Phase: 4

Implemented scope matches the current TASK-005 handoff above. External delivery
channels and mention notifications remain future work.

---

## TASK-004 — Task Management

Status: COMPLETE / READY FOR MANUAL QA AGAIN

Phase: 3

Implemented scope:

- organization-scoped task creation and editing
- controlled TODO, IN_PROGRESS, COMPLETED and CANCELLED lifecycle
- LOW, MEDIUM, HIGH and URGENT priority
- single same-organization assignee or unassigned work
- scheduled and due timestamps with UTC-safe validation
- My Tasks, All Tasks, Upcoming, Overdue, Completed, Archive and Calendar views
- composing title, assignee, status and priority filters
- database-managed idempotent completion and reopening
- 14-day recent-completion visibility with non-destructive derived archive
- lightweight organization-scoped task comments
- compact responsive rows, accessible dialogs, loading/error/empty states
- OWNER/ADMIN/MEMBER collaboration and VIEWER read-only behavior
- server-derived organization/audit scope, restricted column grants and RLS
- pgTAP, action, lifecycle, filtering, migration-contract and UI coverage

Migration `20260825000400_task_management.sql` requires manual application.
Authenticated role and responsive visual QA remain required before merge.

---

## TASK-003 — Company Onboarding

Status: COMPLETE

Phase: 2

Implemented scope:

- structured eight-step company onboarding and profile editing
- durable resumability and completion routing
- organization-scoped company, audience, brand, marketing and competitor data
- OWNER/ADMIN mutation policies with member reads
- idempotent first-submit progress advancement and navigation regression coverage

---

## TASK-002 — Authentication and Organizations

Status: COMPLETE

Phase: 1

Implemented scope:

- Supabase SSR integration with cookie-based sessions
- signup, email confirmation, login and logout
- protected route redirects and authenticated session detection
- organization and membership schema with role foundation
- atomic initial organization creation with OWNER membership
- validated server-side organization context helpers
- restricted grants and row-level security policies
- application shell account and organization context
- authorization, session, migration-contract and UI tests

Real Supabase flow and pgTAP verification remain documented deployment checks
because local Docker and project credentials were unavailable during TASK-002.

---

## TASK-001 — Repository Foundation

Status: COMPLETE

Phase: 0

### Objective

Create the initial Stylus repository foundation.

Do not implement business functionality.

### Requirements

Establish:

- monorepo structure
- Next.js web application skeleton
- TypeScript
- Tailwind CSS
- shadcn/ui foundation
- Lucide React
- shared package structure
- linting
- formatting
- testing
- environment validation
- .env.example
- design tokens
- application shell foundation
- module boundaries
- placeholder public interfaces only where justified

Create an initial professional application shell containing:

- sidebar
- top navigation area
- main content region
- responsive navigation behavior

The shell should establish the Stylus visual direction without
implementing real business pages.

### UI Requirements

- professional SaaS appearance
- Lucide icons
- no emojis as interface icons
- restrained styling
- neutral surfaces
- accessible contrast
- responsive
- no excessive gradients
- no glassmorphism-heavy design
- no glowing UI
- no unnecessary animations

### Do NOT Implement

- real authentication flows
- task management
- reminders
- notifications
- whiteboard functionality
- marketing functionality
- Reel analysis
- AI agents
- AI model calls
- Web Agency integration

### Acceptance Criteria

- dependencies install successfully
- development server starts
- application shell renders
- lint passes
- typecheck passes
- tests pass
- production build passes
- repository follows documented architecture
- no business functionality has been prematurely implemented
- documentation matches implementation

### Completion Procedure

After verification:

1. Mark TASK-001 COMPLETE.
2. Update PROJECT_STATE.md.
3. Update docs/ROADMAP.md.
4. Move TASK-002 to Current.
5. Record unresolved issues if any.

---

# Planned Queue

## TASK-006 — Whiteboard Foundation

Planned scope:

- boards
- infinite/canvas workspace
- pan
- zoom
- text
- sticky notes
- images
- shapes
- arrows
- drag
- resize
- layering

---

## TASK-007 — Whiteboard Collaboration

Planned scope:

- comments
- element comments
- @mentions
- realtime updates
- board activity
- permissions

---

## TASK-008 — Plugin Framework

Planned scope:

- plugin manifest
- registry
- capability registration
- permissions
- navigation contributions
- event handlers
- plugin isolation
- example test plugin

---

## TASK-009 — AI Foundation

Planned scope:

- ModelGateway
- provider adapters
- logical model profiles
- deterministic policy/budget routing
- normalized text and structured generation
- trusted tool registry foundation
- AI policy and metadata-only run lifecycle
- fake provider for testing

No agents, workflows, memory retrieval or Marketing execution yet.

---

## TASK-011 — Heavy Job Infrastructure

Planned scope:

- persisted jobs
- worker claims
- progress
- retries
- heartbeat
- stale job recovery
- failure handling

---

## TASK-012 — Windows Worker

Planned scope:

- worker authentication
- job claiming
- Ollama detection
- FFmpeg detection
- transcription dependency detection
- heartbeat
- result upload
- dummy end-to-end heavy job

---

## TASK-013 — Marketing Plugin Foundation

Status: READY FOR MANUAL QA

Planned scope:

- Marketing plugin
- navigation
- competitors
- manual Reel Ideas
- campaigns
- research
- creative briefs

No full agent council yet.

Implemented as five plugin-owned, organization-scoped tables with soft
archival, same-organization optional campaign/Core-competitor relationships,
meaningful bounded activity events, guarded routes, and OWNER/ADMIN/MEMBER
write plus VIEWER read policy. No AI, memory writes, jobs, scraping, ingestion,
or comments are part of TASK-013.

---

## TASK-014 — Competitor Reel Analysis

Implemented on `codex/task-014-competitor-reel-analysis`:

- manual MP4 upload with optional metadata-only source URL
- private organization-scoped `marketing-reel-media` Storage
- distinct competitor Reel, bounded transcript, and versioned analysis records
- durable `marketing.competitor-reel.extract` EXTERNAL_WORKER job
- fixed FFmpeg/ffprobe metadata, audio, and bounded scene-cut extraction
- fixed shell-free whisper.cpp local transcription with bounded JSON parsing
- narrow claimed-job signed-download and result-persistence broker operations
- text-only structured ModelGateway interpretation and ordinary `ai_runs` trace
- archive/restore, cancellation, re-analysis, activity, role, plugin, and RLS boundaries
- no Instagram download/scraping, OCR, semantic vision, or automatic memory write

The hosted migration is applied. Manual QA proved the native extraction and
transcript path, then exposed a LOCAL_ONLY Ollama `provider_unavailable` failure
after ModelGateway run initialization. Corrective work preserves the normalized
AI category through the worker failure report and leaves domain failure state to
the terminal-job synchronization trigger. The exhausted QA job is DEAD_LETTER;
use a new analysis version for retest. Do not begin TASK-015 until TASK-014
manual QA is accepted.

Second QA proved Ollama connectivity and isolated its grammar rejection to the
generated `summary.maxLength: 2000`, equal to llama.cpp's rejected repetition
threshold. The Ollama adapter removes only unrepresentable large string bounds;
the original Zod schema still validates every returned object. Structured HTTP
400 maps to terminal `validation_failed`. Hosted state confirms the legitimate
failure report reached the RPC and produced FAILED attempt 1/3; added exact
serializer/broker tests and split safe envelope/payload diagnostics cover the
separately observed 400 without loosening the contract.

Manual-QA corrective hardening replaces Python/faster-whisper/PyAV after Windows
Smart App Control blocked PyAV 18.1.0. The worker now requires explicitly
configured whisper.cpp executable/model paths, validates the complete native
runtime before advertising the Marketing capability, and preserves the existing
bounded transcript and broker contract without a database migration. Stylus
does not disable or weaken Windows application-control policy.

Corrective verification: formatting, lint, worker/web typechecks, 30 worker
tests, 468 web tests (498 total), and worker/web production builds passed. No
dependency or migration change was required. Hosted whisper.cpp manual QA
reached transcript persistence successfully. Interpretation/failure-lifecycle
manual retest remains pending; no additional migration is required.

---

## TASK-015 — Creative Council V1

Status: COMPLETE / MERGED

Initial agents:

- Hook Strategist
- Script Writer
- Creative Critic

Implemented as one deterministic synchronous Marketing workflow starting from
one active Reel Idea. It performs exactly one structured ModelGateway call for
each agent (`balanced`, `balanced`, `reasoning`), persists immutable run/stage
history and versioned Reel Briefs, accepts zero-to-three explicitly selected
completed TASK-014 analyses through an allowlisted projection, and retrieves no
durable Marketing memory. `/apps/marketing/creative-studio` provides bounded
context review, pending-safe execution, stage/history inspection, and VIEWER
read-only access. Database/service idempotency prevents replayed or concurrent
duplicate runs while a new intentional request creates the next version.

Verification passed: 8 focused files/48 tests, lint, worker/web type checking,
5 worker files/32 tests, 112 web files/513 tests, and both production builds.
All TASK-015 files pass formatting. Linked dry-run reports only
`20260825001500_creative_council_v1.sql` pending during implementation; that run
did not apply it. Hosted manual QA was subsequently accepted.

Manual QA was accepted and TASK-015 was merged into `main` as `7a17d2b`.
Its three-agent Create workflow remains unchanged; Ask Creative Council is a
separate future interaction mode.

---

## TASK-016 — Creative Council Expansion

Status: IMPLEMENTED / READY FOR MANUAL QA AGAIN

Add:

- Audience Researcher
- Trend Researcher
- Competitor Analyst
- Content Strategist
- Retention Editor
- Visual Director
- Brand Director
- Creative Judge

Expanded specialists and orchestration primitives must be reusable by both
future bounded Create workflows and bounded Ask Council workflows. Do not bind
agent contracts exclusively to Reel Brief generation. TASK-016 preserves finite,
code-defined workflows and does not implement the full conversational Ask
Creative Council product unless separately authorized.

Implementation adds Challenge Reviewer (`marketing.challenge-reviewer`) and a
five-call Strategic Review artifact without changing TASK-015's three-call Reel
Brief workflow. TASK-016 is merged and TASK-017 follows it as a separate
external-evidence capability.

---

## TASK-017 — Marketing Research

Status: COMPLETE / MERGED

Implemented scope:

- fixed-host Hacker News top/new/ask retrieval
- explicit public-HTTPS RSS/Atom feeds through centralized pinned-DNS safe fetch
- durable SERVERLESS research jobs, immediate hosted execution, and
  authenticated once-daily recovery Cron compatible with Vercel Hobby
- deterministic bounded normalization, hashing, deduplication and evidence
- exactly one trusted structured synthesis maximum
- immutable source, evidence and report history with RLS

The original V1 foundation excluded article-body fetching. TASK-017B adds
matched-story content enrichment without adding Reddit, generic web discovery,
social scraping, automatic Council research or automatic memory promotion.

---

## TASK-017D — Fashion Social Intelligence

Status: COMPLETE / HOSTED ACCEPTANCE PASSED / READY FOR USER-MANAGED MERGE

Implementation adds a deterministic `SOCIAL` source family, a common official
transport boundary, first-class capability/status records for Instagram,
TikTok, YouTube and Pinterest, typed immutable social evidence, modality-aware
social/content/competitor report fields and an organization-scoped competitor
social-profile registry. No platform is activated in V1 because its current
official approval, intended-use or retention/deletion contract is not yet
compatible with the deployed immutable evidence lifecycle. Selected social
sources fail closed with safe observations; no scraper or unofficial fallback
exists. TASK-017C relevance, exact-EVID, RLS, zero/one ModelGateway synthesis,
partial-source semantics and durable SERVERLESS execution remain authoritative.

Hosted acceptance passed on 2026-09-01. Run
`823ef89e-bfae-4dda-9e53-11a61bd23f72` and SERVERLESS job
`b7e064d4-868c-44dc-811c-eacbb9f0a3b0` persisted the deterministic
`REDDIT` + `SOCIAL` plan. Social resolved to `YOUTUBE`; both selected sources
failed closed as `POLICY_DENIED` / `source_unavailable`. The run persisted zero
evidence and reports, made zero AI calls, and created no Council, Strategic
Review, memory, TASK-018 or TASK-020 side effect. Migration
`20260825001740_fashion_social_intelligence.sql` is present in the hosted
ledger. TASK-017D is ready for user-managed merge; TASK-018 is next after merge.

---

## TASK-017E — Fashion Web & Consumer Evidence Expansion

Status: LOCAL VERIFICATION PASS / HOSTED ACCEPTANCE PENDING

Extend the existing durable External Research workflow with deterministic,
intent-aware bounded public-web discovery for fashion and consumer evidence.
Discovery and fetch remain separate trust boundaries: provider results are
transient untrusted candidates, while every retained page must independently
pass URL policy, centralized pinned-DNS safe-fetch, deterministic extraction,
fashion relevance, normalization and deduplication. Ordinary research remains
bounded to zero or one ModelGateway synthesis call and invokes no Council,
memory, TASK-018 or TASK-020 path.

The implementation uses fixed-host Tavily Search only for transient candidate
URL/title metadata. It requests no provider answer/raw content and persists no
search snippet. Retained `WEB_PAGE` evidence comes only from an independent
robots-aware centralized pinned-DNS fetch and deterministic extraction. The
forward migration is
`20260825001750_fashion_web_consumer_evidence.sql`. TASK-017E remains current
until one hosted acceptance run passes.

Local verification passes: 10 focused files / 125 tests, 141 full web files /
791 tests, 5 worker files / 32 tests, lint, worker/web typechecks, worker/web
production builds, scoped formatting, migration contracts and npm audit with
zero vulnerabilities. The linked dry run reported only migration
`20260825001750_fashion_web_consumer_evidence.sql`. Its first apply exposed an
inline PL/pgSQL `CASE` parser ambiguity; the still-unapplied migration was
corrected to use a typed source-count-limit variable, PostgreSQL accepted it,
and the linked ledger now records `01750` applied. Local pgTAP is unavailable
because Docker/Podman is not installed. Hosted provider execution remains
required before completion.

The first hosted acceptance run reached Tavily and independently retrieved
three relevant full pages, but failed safely with zero evidence because the
shared persistence priority list omitted the new `WEB_PAGE` type. The narrow
correction includes `WEB_PAGE` in deterministic evidence selection without
changing discovery, SSRF, robots, extraction or relevance behavior. Its
regression and adapter suite pass 2 files / 17 tests; the updated full web suite
passes 141 files / 792 tests, plus lint, web typecheck and production build.
One additional deployed acceptance run must pass before completion.

The second hosted run (`197b9fc3-e7c3-4907-91e1-e4255b7db5ce`) retained five
`WEB_PAGE` rows from three independently fetched full pages, confirming the
persistence correction. Its one AI run succeeded, then application-side
semantic validation rejected an output shape that the provider schema had
allowed despite the absence of visual or configured-competitor evidence. The
provider schema now derives visual/competitor section limits from the exact
current-run evidence while the existing defensive validator remains in place.
The corrective focused suite passes 2 files / 22 tests and the complete web
suite passes 141 files / 793 tests; lint, worker/web typechecks and both
production builds also pass. Deploy this correction and run one final hosted
acceptance retest before marking TASK-017E complete.

---

## TASK-018 — Marketing Performance Learning

Status: COMPLETE / MERGED

Implemented scope:

- manually registered organization-scoped Instagram Reel publications with
  optional exact Reel Brief version linkage and optional explicit reuse of the
  TASK-017C Content Opportunity taxonomy;
- append-only manual performance snapshots with nullable raw metrics,
  nonnegative bounds and UTC observation provenance;
- deterministic explicit-denominator derived metrics and four observation-age
  horizons;
- latest-per-content/horizon, organization-local median baseline comparison;
- five-item baseline and three-item segment safeguards with deterministic
  WEAK/MODERATE/STRONG descriptive evidence labels;
- immutable, idempotent, exact-content/snapshot/Reel-Brief Performance
  Learnings under `marketing-performance-learning-v1`;
- protected `/apps/marketing/performance` UI and O/A/M write, VIEWER read-only
  behavior; and
- database RLS, same-organization foreign keys, service-only learning
  persistence, immutable-history triggers and bounded activity events.

Deliberately excluded: experiments, automatic Instagram/API ingestion,
scraping, AI interpretation, automatic Council or Strategic Review execution,
External Research execution, memory promotion, predictive scoring,
cross-organization benchmarks and TASK-020. Future Council consumption remains
an explicit later authorized integration, not TASK-018 behavior.

---

## TASK-019 — Web Agency Integration

Status: DEFERRED

Integrate the separate AI Web Agency through Stylus plugin interfaces.

Agency memory must remain isolated.

Deferred because the separate `ai-web-agency` implementation is not yet mature
enough for a stable integration contract. It is not cancelled or renumbered.

---

## TASK-020 — Ask Council

Status: LOCAL IMPLEMENTATION VERIFIED / HOSTED ACCEPTANCE PENDING

Implemented scope:

- conversational Marketing questions from authorized team members
- bounded company-aware Company and Marketing context
- code-defined intent/workflow routing to the smallest approved specialist set
- synthesized team-facing answers with concise perspectives, evidence,
  assumptions, disagreements, risks, and confidence where appropriate
- bounded collaborative conversation/history persistence
- organization, role, plugin, AI-policy, and ModelGateway boundaries
- explicit call, cost, context, and stopping limits using logical model tiers
- optional explicit use of TASK-017 research evidence when a selected workflow
  requires research; ordinary questions do not imply web research
- read-only TASK-018 performance evidence through an authorized bounded
  interface

Migration `20260825002000_ask_council.sql` adds organization-scoped,
RLS-protected conversations, immutable messages/turn provenance, typed exact
context references and specialist/AI-run history. Workflow mutation is
service-only; archival is guarded and history-preserving.

Do not implement Ask Council as a generic chatbot, an unrestricted research
assistant, or an autonomous swarm. It must not expose raw chain-of-thought,
spawn arbitrary agents, invoke arbitrary tools, broaden Marketing into agency
memory, or write durable memory automatically. Suggested actions are advisory
text and execute nothing.
