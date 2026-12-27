# Usability verification, 27 December 2026

Status **partial**. The [010C performance investigation](PERFORMANCE.md) adds frame measurements and isolates Auth connection turnover. [Audit and route matrix](UX_AUDIT.md) · [Onboarding specification](ONBOARDING_UX.md)

## TASK-010B environment and boundaries

The previous demo had been cleaned. Supabase status stopped at LegacyStatusDbInspectError because Docker was unavailable (docker command not found). Podman was unavailable too. No virtualization changes, remote seed or production credentials. For browser work we ran an isolated native Windows stack on loopback. PostgreSQL 19, Supabase Auth v2.200.0 with a Windows listener adaptation, and PostgREST 13.0.8 served real password signup, token verification, RLS and data writes. A local proxy forwarded Auth and REST and timed requests. The local bootstrap supplied the database roles, auth helpers and storage metadata. All 53 repository migrations ran unchanged. Normal app checks stayed enabled.

The repository demo created fictional accounts, tasks, notes, learning, evidence, Marketing records, memory and a board. The Docker inventory step was run through the same inventory reader with a local read-only database connection and asset verification. A small local adapter handled sample PNG objects with identity and RLS checks. This cannot verify hosted Storage signatures, Realtime delivery, outbound email or external providers. Local signup auto-confirmed. Do not publish the ignored QA directory. It contains test credentials, invite state and browser traces. Reproducing the native workaround requires its local scripts. Local QA services were stopped after testing. The standard supported path remains the repository demo on local Supabase.

## Signed-in results

Open the local comparison gallery at `.release-qa/b-gallery.html` from the worktree. The original gallery remains at .release-qa/index.html. In b-before and b-after compare new.png and first.png for the first-run change, notes1440.png for placement, apps-marketing360.png for navigation and the board detail at 360 for title space. MEMBER.png, VIEWER.png and switch.png are additional after states. The two competitor detail before images were taken during 010B before the upload label fix. These captures show interface states and may include pending data.

- A new owner signed up with local confirmation, created an organization, reached Home, saved a note and read it after reload. Before the change a visit to Notes sent an incomplete owner back to company setup. The same returning account reached Home afterward, resumed its saved industry, edited it, left with Back to Home and saw the updated value on reopening.
- The owner issued real invitations through Team. A member and viewer signed up, accepted, visited Notes, attempted company editing and reopened used links. Both were redirected from setup to profile and saw an unavailable invitation on reuse. Only the member saw note creation. A second owner joined a second workspace. The original note deep link was unavailable after switching away and readable after switching back. One return to Home from Settings took 8,184 ms during concurrent checks. No equivalent selector existed before.
- Chromium visited 31 protected paths at 1440 and 360. See b-after/routes.json and the final competitor detail rescan in b-after/detail.json. The sweep covered Activity, AI, Apps, every listed Marketing page including a real competitor, Company Profile, Home, Jobs, Memory, Notes, integrations, Settings, Tasks, Team, Boards, a populated board and Workers. Existing organization creation and completed onboarding redirected to Home. The disabled example plugin showed the missing-page UI under streamed HTTP 200. No horizontal document overflow. The earlier narrow Board target violation cleared. The competitor upload lacked an accessible name at both sizes. The labeled input passed both rescans. No other axe findings under wcag2a, wcag2aa, wcag21aa and wcag22aa in this sample.
- The returning owner also completed all seven optional profile forms at 390 px, interrupted during Audience and resumed through Company Profile, left competitors empty, confirmed Review and reopened the populated profile. All eight screens fit horizontally. The existing finish action sent the browser to the root, which resolves to Home for signed-in accounts. The after gallery includes setup images for each step.
- Route visits do not prove every mutation or role combination. Real confirmation emails, touch hardware, assistive technology, live collaboration and external analysis remain outside this evidence.

## 010B verification record

The clean npm test run passed 1,642 tests (1,542 web across 269 files, 36 worker and 64 demo). The earlier overlapping run had seven timeouts and three obsolete expectations for Settings, the company loader and Notes metadata. Corrected those assertions to cover the new destinations and shared loader. No timeout changes were needed for the clean unit run.

Production build, typecheck, lint and formatting passed. The isolated database suite passed 1,138 assertions in 30 suites across 53 migrations. The upgrade check preserved data and access boundaries. No schema change. All 33 release tests passed across Chromium, Firefox and WebKit including public recovery, responsiveness, direct authenticated deep links, keyboard Notes dialog open and Escape, Tasks and Board interactions. The run used a 300 second command-line timeout because the local host was busy. Chromium's signed-in workflow took 2 minutes, Firefox 1.3 minutes and WebKit 40.7 seconds. The committed timeout remains 90 seconds. All three signed-in tests passed again with that default (Chromium 1.1 minutes, Firefox 1.2 minutes, WebKit 53.4 seconds).

## Authenticated interaction measurements

Production Next, Chromium at 1440 × 900, identical fictional owner, sequence and selectors. Three passes per build per comparison. Read b-before/perf.json and b-final/perf.json with their Chrome trace.json files. Intermediate b-after timings preceded the Home and Board pending indicators. Medians in milliseconds. First is click capture to first body mutation, a proxy that may include unrelated changes and does not guarantee visible paint. Ready is the expected URL, heading, control or dialog state and a frame. JS is the CDP script duration delta. Browser counts include RSC and API responses in the observation window, including nearby prefetches. The proxy also logged local Auth and REST completion times without request bodies.

| Action | First before → after | Ready before → after | JS before → after | Browser responses before → after |
| --- | --- | --- | --- | --- |
| Sidebar Tasks | 3 → 7 | 1887 → 4649 | 587 → 98 | 14 → 7 |
| All tasks | 986 → 5 | 990 → 2265 | 30 → 93 | 1 → 1 |
| Open task | 26 → 44 | 2431 → 4060 | 52 → 100 | 5 → 1 |
| Back to list | 12 → 26 | 47 → 91 | 28 → 63 | 0 → 0 |
| Home | 2 → 4 | 1897 → 3614 | 41 → 72 | 4 → 3 |
| Home to Working Notes | 15 → 4 | 850 → 2479 | 19 → 40 | 2 → 2 |
| New note dialog | 21 → 41 | 42 → 92 | 14 → 31 | 0 → 0 |
| Close dialog | 9 → 16 | 27 → 61 | 6 → 14 | 0 → 0 |
| Search missing title | 721 → 6 | 740 → 2085 | 21 → 61 | 1 → 1 |
| Boards | 2 → 3 | 1356 → 3005 | 21 → 42 | 1 → 1 |
| Open board | 154 → 3 | 1385 → 4600 | 141 → 355 | 2 → 1 |
| Shapes menu | 3 → 4 | 35 → 83 | 2 → 6 | 0 → 0 |

### Repeat after the browser suite finished

The previous table preserves the run under load. The same built code, browser script and account were run three more times in b-steady. Unit tests were still running. The baseline is unchanged. These medians are the closer comparison by local Auth time and dialog CPU cost.

| Action | First before → after | Ready before → after | JS before → after | Browser responses before → after |
| --- | --- | --- | --- | --- |
| Sidebar Tasks | 3 → 3 | 1887 → 1382 | 587 → 46 | 14 → 2 |
| All tasks | 986 → 3 | 990 → 1106 | 30 → 42 | 1 → 1 |
| Open task | 26 → 23 | 2431 → 1917 | 52 → 54 | 5 → 1 |
| Back to list | 12 → 13 | 47 → 75 | 28 → 30 | 0 → 0 |
| Home | 2 → 2 | 1897 → 1531 | 41 → 31 | 4 → 4 |
| Home to Working Notes | 15 → 1 | 850 → 1366 | 19 → 23 | 2 → 1 |
| New note dialog | 21 → 23 | 42 → 50 | 14 → 16 | 0 → 0 |
| Close dialog | 9 → 11 | 27 → 36 | 6 → 7 | 0 → 0 |
| Search missing title | 721 → 3 | 740 → 864 | 21 → 26 | 1 → 1 |
| Boards | 2 → 1 | 1356 → 1350 | 21 → 16 | 1 → 1 |
| Open board | 154 → 1 | 1385 → 1522 | 141 → 154 | 2 → 1 |
| Shapes menu | 3 → 3 | 35 → 45 | 2 → 3 | 0 → 0 |

The first tab's Auth calls took 348 and 456 ms on this repeat, membership and organization 7 and 5 ms, tasks and members 24 and 29 ms and the summary RPC 26 ms. One event dispatch lasted 103 ms. Tasks and task details finished sooner on this repeat. Notes and board detail signaled navigation earlier but still finished later. Avoiding background prefetch can leave more work for a later click.

**What changed.** The first tab request originally waited for a server response before a DOM change. Link pending states and a search transition now signal work immediately. Notes search retains the GET route. The dialog and Shapes menu operate locally. Disabling automatic prefetch on frequently rendered links reduced traffic around Tasks. The guard removed one progress read per workspace entry. No shared authorization cache or broad data invalidation was introduced. Organization switches deliberately invalidate the layout.

**What is still slow.** In the first tab sample the local symmetric-token proxy claims check and server user validation produced two sequential Auth reads (257 and 266 ms before, 950 and 907 ms after). Membership and organization REST calls took 4 and 6 ms before, 12 and 17 ms after. The old progress query took 6 ms. Parallel task and member reads preceded the summary RPC. Afterward those three took 83, 84 and 53 ms respectively. These include transport and RLS, not isolated SQL execution. The checks have separate purposes. Both stay in place.

Final runs overlapped other checks. Even local dialog work slowed. Host conditions differ too much to attribute the longer waits solely to the patch or extrapolate to hosted keys. The longest captured layout events were 154 and 173 ms. The final trace also includes a 351 ms event dispatch. Median measured layout during board entry was 11 then 33 ms. Script time includes React. Production traces did not separate React commits, component remounts or hydration. No evidence singles out animation, global state or bundle size as the main cause. Direct loads exercise hydration separately from the client navigation sequence. No overall speedup is established. Repeat under controlled load with server spans before changing session validation or caching.

## Initial TASK-010 method and artifacts

The baseline was origin/main at 04335f1. The primary checkout had unrelated edits, so this review used a dedicated worktree, Node 24 and npm ci. Next production builds ran against loopback configuration without hosted credentials. Read-only Chromium visits to the [public site](https://stylus-web-pink.vercel.app/) covered landing, About, login, signup, confirmation error and malformed invitation at 390 and 1440. No public form submissions.

Local evidence is deliberately ignored by Git per [Development](DEVELOPMENT.md). Open `.release-qa/index.html` for 42 before/after pairs. Examples include `index360.png`, `signup1440.png`, `login-error.png`, `marketing360.png`, `home1440.png` and `experiment360.png` in both `.release-qa/before` and `.release-qa/after`. Hosted captures are in `.release-qa/public`. The page probe stores `routes.json` and `rows.json` in each local directory. Original fixture captures missed the optimized brand asset. Later captures resolve it locally. The app logo did not change.

- Repeated 37 anonymous GETs against the built app, including a malformed invite, representative setup and dynamic paths. Same status and redirect destination for all 37. Five 200, one 404, 31 login redirects. The route contract tests cover signed-in policy.
- Six public and error screens at 360, 390, 768, 1024, 1280, 1440 and 1920 CSS pixels with 900px height, reduced motion. No document overflow. Both silent videos played in Chromium at 360 and 1440, with adjacent text descriptions. Public source and self-hosting links returned HTTP 200. No new video or captions.
- Auth validation baseline lost the input and focus. Afterward, a malformed email remained in both forms and focus moved to email. Signup contact retention is now a release test. Keyboard checks included skip navigation, tour arrows, returning to evidence and expanding optional details. The release suite also exercises delayed images, no JavaScript and light/dark entry surfaces.
- Rendered components separately using Vitest with fictional props and production CSS in Chromium at the same seven widths. Covered seven setup forms, organization input, empty Home, shared header, hypotheses, experiments and learning. No horizontal overflow in these fixtures. At 360px the Marketing form with collapsed options put the required channel before the secondary objectives. Native disclosure toggled with Enter. These static fixtures do not exercise server mutations or authenticated navigation.
- Axe WCAG A/AA tag subset reported zero violations on the six local public/error screens at 360 and 1440 and the 13 isolated fixtures at 360 with disclosures expanded. This is limited evidence. Screen readers, physical touch, zoom, complex board interactions and end-to-end focus across authenticated transitions still need manual testing.

### Interactive fixture follow-up

Mounted the actual React forms, Home and growth list in Chromium with isolated navigation and actions that reject writes. No session or live service was used. Confirmed the suggested company name, focus on invalid industry, text retention through a failed draft retry, restoration of a supplied draft after reload, focus on the missing primary channel and inclusion of a checked secondary objective after collapse. Verified the filtered archive reset URL and viewer controls. The experiment dialog opened with Enter, kept focus during 24 Tab presses and returned focus to its opener on Escape.

A synthetic stress fixture supplied 90 attention items with unbroken 216-character titles. The original item widened the 360px document to 1520px. After fixing the shrinking and wrapping of the title, document width matched each of the seven viewport widths. See the long360 and experiment-dialog360 pairs. These captures compare the versions immediately before and after the follow-up corrections.

## Local performance samples

Chromium navigation entries and buffered performance observers, same sequence and viewport sizes, single pass with a short post-load window. At 1440px initial product resources dropped from 11 to 10. The hidden 49,924-byte dark preview was absent on the light page. At 360px counts went from 13 to 10. Both visible previews loaded. Desktop observed LCP went from 468 to 712 ms and CLS stayed at 0.0042. At 360px LCP went from 156 to 232 ms and CLS stayed zero. At 768px LCP went from 264 to 156 ms. Concurrent test load varied. No speed improvement is established. Recheck hero loading under controlled throttling before release. INP, production field data and authenticated list performance were not measured.

## Initial checks before 010B

- The initial suite started before edits and overlapped implementation. Its sole failure was the existing Board section presentation test timing out at 5 seconds before UI changes. It passed in the focused rerun without timeout changes.
- On the rebuilt app, Chromium, Firefox and WebKit each decoded the correct dark hero preview at 360 and 1440 with no horizontal overflow. Each followed footer to About to signup, then confirmed the login-to-signup link and hidden return field retained a synthetic invitation path. This did not redeem an invitation.

- Worker and web production builds, lint, typecheck, format check and dependency license inventory passed. The first formatting pass raced a temporary fixture file. A clean rerun passed.
- Focused Vitest runs passed 72 onboarding/auth/Home/About tests, 27 growth/navigation/permission-related tests, 30 Board and page contract tests, and eight setup form tests including subsequent regressions. Runs overlap. The full npm test rerun passed 1,540 web tests across 269 files, 36 worker tests and 64 demo tests.
- Isolated PostgreSQL passed 30 suites, 1,138 assertions and 53 migrations. Upgrade preservation passed. No migrations, new dependencies, security policy or server mutation changes.
- Playwright passed 30 distinct public and fixture cases across Chromium, Firefox and WebKit. Firefox initially crashed creating tabs in the sandbox and passed its ten accessible cases on retry outside it. All three authenticated cases stopped at the required demo precondition. No tests were skipped or weakened.
- At this stage local Docker was unavailable, and the older release demo is marked cleaned. Per development guidance, no virtualization setup or hosted seeding. Unverified in a live browser are valid signup and email confirmation, joining, organization creation, switching, setup recovery, first write, returning login, permission-specific navigation, large datasets, record creation, editing and linking, task/experiment transitions, Boards, settings and integrations. No native Supabase or remote CI result is claimed.

## Review basis

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) for accessibility criteria and [Nielsen’s heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) for visibility, recovery and user control. [Wikipedia’s editorial observations](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) informed the review of inflated phrasing and repetitive labels. They cannot establish authorship. The natural-writing skill was unavailable, so the supplied writing rules governed copy.
