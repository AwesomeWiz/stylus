# Stylus usability audit

27 December 2026 · Based on 04335f1. See [onboarding](ONBOARDING_UX.md) and [verification](UX_VERIFICATION.md).

## Assessment

The product is clearest when it shows the trail from a customer observation to the decision to test again. The public tour does this well. The prior server gate delayed that first action until an owner confirmed a business profile. Owners now reach Home immediately after organization creation. Discoverability of research inside optional Marketing still needs observation with users.

Core navigation groups Home, Tasks, Boards and Working Notes. Settings leads to company, Team, Memory, AI, Integrations, Trusted Apps, Workers and Jobs. Activity belongs to Home. Marketing routes share an active destination when available. Keep these relationships and contextual links. Adding a second checklist or a parallel set of project pages would duplicate existing entry points. Milestones live in Tasks. Search, notification controls, permissions and record detail are embedded surfaces. There are no dedicated project, goal or password recovery pages in the inventory.

## Findings and evidence

Priority reflects the impact of a failure, without estimates of prevalence. No confirmed P0. Browser means local production rendering. Component means an isolated fixture, with no proof of a live signed-in workflow.

| ID  | Priority | Who and reproduction                                                                                                                                          | Change and intended benefit                                                                                                                                             | State                                                                               |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| U01 | P1       | Signup and login users submit an invalid email. Chromium cleared contact details and lost focus. Organization creation shared the uncontrolled input pattern. | Keep contact and organization names in the form and focus the first invalid input. Passwords stay uncontrolled.                                                         | Implemented. Browser for auth, component only for organization.                     |
| U02 | P1       | Owners reach Marketing setup. Nine optional checkboxes precede an unmarked required channel. Steps 2–6 interleave optional and required fields.               | Mark required groups, show required fields first, disclose optional sections and reveal errors. Reuse the organization name unless a profile or draft takes precedence. | Implemented. Component and validation tests.                                        |
| U03 | P1 | Profile progress blocked everyone, including invitees. | Validate membership on entry and enforce profile sequence only within setup. | Browser and policy tests. See onboarding. |
| U04 | P2       | Compare Experiment and Learning images. The demo measures first-step completion but asks about an unaided shared task.                                        | Explain the missing observation and the follow-up test. Avoid claiming the criterion passed.                                                                            | Narrative corrected. Existing sample screenshots and seed still differ.             |
| U05 | P2       | Readers see creation advice for empty filtered experiment lists and identical advice for hypotheses.                                                          | Clear filters within the current archive scope, return from exhausted pages and distinguish actual empty states and read-only access.                                   | Implemented. Component and filter tests.                                            |
| U06 | P2       | Small-screen setup repeats the step and title above and below navigation. Positioning jumps from h1 to h3.                                                    | Keep one visible step count and one title, with h2 subsections and a focusable skip target.                                                                             | Implemented. Component review.                                                      |
| U07 | P2       | Evaluators on About have no direct route to signup or the tour. Landing footer lacks About.                                                                   | Connect public pages, explain optional Marketing and list practical integration limits.                                                                                 | Implemented. Public page checks.                                                    |
| U08 | P2       | Initial desktop request loads both theme captures.                                                                                                            | Defer hidden images and keep visible preview priority high.                                                                                                             | Implemented. See network comparison.                                                |
| U09 | P3       | On Home with no attention items, sorting instructions precede an empty list.                                                                                  | Remove the sorting preamble and suggest Working Notes or a task for contributors. Keep existing assigned-work links.                                                    | Implemented. Component review.                                                      |
| U10 | P3       | Workspace headers, auth artwork and five landing sections repeat their context above the title.                                                               | Drop duplicate labels. Keep the hero category, record IDs, statuses and navigation labels.                                                                              | Implemented. Browser and component review.                                          |
| U11 | P2       | Home on mobile with a 216-character unbroken task name expanded a 360px viewport to 1520px.                                                                   | Let the flex item shrink and wrap the full title so the reason and link stay on screen.                                                                                 | Implemented. Verified in Chromium with 90 supplied attention items at seven widths. |

## Signed-in findings

- **Working Notes** holds shared, editable working content. A note can stand alone or refer to other work. Search, archiving and a permanent link make it useful throughout the day. It has no personal notebook or project prerequisite. Putting it in Settings hid capture alongside administrative controls. Primary navigation and Home now link directly to /notes. Keep the Company Memory link for intentional promotion. A second knowledge menu would add another click and blur the difference between drafts and approved material. Existing note IDs, permissions, archived searches and links still apply.
- **Switching organizations** previously depended on accepting another invitation. Settings now lets people choose another visible membership. Server validation precedes any cookie change. The current workspace stays selected if validation fails.
- **Mobile** review found a compressed Board title competing with Insert and crowded Marketing links. Reserve title width and wrap navigation. Empty searches now offer a way back to the current Notes list. Viewers see no creation prompt.
- **Latency** was observable on real task views, Notes search and Board opening. Authenticated route prefetches competed with current work. The before and after numbers, scope of pending feedback and limitations are in [verification](UX_VERIFICATION.md).

## Coverage

Inventory comes from tracked App Router page files with route groups removed. Each row records the anonymous HTTP probe. This table preserves initial anonymous and fixture evidence. The signed-in follow-up is in the verification report. Component rows add separate rendered evidence. A redirect does not test the page behind it. API routes, metadata and callbacks are outside this page count.

| Page                                       | Anonymous response | Additional coverage                 |
| ------------------------------------------ | ------------------ | ----------------------------------- |
| /activity                                  | 307 /login         | Sign-in required                    |
| /ai                                        | 307 /login         | Sign-in required                    |
| /apps/example                              | 307 /login         | Sign-in required                    |
| /apps/marketing/campaigns                  | 307 /login         | Sign-in required                    |
| /apps/marketing/competitors/[competitorId] | 307 /login         | Sign-in required                    |
| /apps/marketing/competitors                | 307 /login         | Sign-in required                    |
| /apps/marketing/council                    | 307 /login         | Sign-in required                    |
| /apps/marketing/creative-briefs            | 307 /login         | Sign-in required                    |
| /apps/marketing/creative-studio            | 307 /login         | Sign-in required                    |
| /apps/marketing/experiments                | 307 /login         | Filtered list fixture               |
| /apps/marketing/hypotheses                 | 307 /login         | Empty list fixture                  |
| /apps/marketing/learn                      | 307 /login         | Empty list fixture                  |
| /apps/marketing                            | 307 /login         | Sign-in required                    |
| /apps/marketing/performance                | 307 /login         | Sign-in required                    |
| /apps/marketing/reel-ideas                 | 307 /login         | Sign-in required                    |
| /apps/marketing/research                   | 307 /login         | Sign-in required                    |
| /apps                                      | 307 /login         | Sign-in required                    |
| /company/profile                           | 307 /login         | Sign-in required                    |
| /home                                      | 307 /login         | Empty Home fixture                  |
| /jobs                                      | 307 /login         | Sign-in required                    |
| /memory                                    | 307 /login         | Sign-in required                    |
| /notes                                     | 307 /login         | Sign-in required                    |
| /settings/integrations                     | 307 /login         | Sign-in required                    |
| /settings                                  | 307 /login         | Sign-in required                    |
| /tasks                                     | 307 /login         | Sign-in required                    |
| /team                                      | 307 /login         | Sign-in required                    |
| /whiteboards                               | 307 /login         | Sign-in required                    |
| /workers                                   | 307 /login         | Sign-in required                    |
| /about                                     | 200                | Public browser                      |
| /auth/error                                | 200                | Public browser                      |
| /invite/[token]                            | 404                | Malformed token, no live invitation |
| /login                                     | 200                | Public browser                      |
| /onboarding/[step]                         | 307 /login         | Seven step fixtures, review source  |
| /organization/new                          | 307 /login         | Name form fixture                   |
| /                                          | 200                | Public browser                      |
| /signup                                    | 200                | Public browser                      |
| /whiteboards/[boardId]                     | 307 /login         | Sign-in required                    |
