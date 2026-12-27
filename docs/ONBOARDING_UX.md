# Onboarding and returning to work

## Who needs what

These are design assumptions. No interviews or usage data were available. Following [DesignerUp’s onboarding review](https://designerup.co/blog/i-studied-the-ux-ui-of-over-200-onboarding-flows-heres-everything-i-learned/), judge the flow by the work someone can do afterward. Do not count signup, navigation or tour clicks as activation.

| Context            | First useful outcome                                              | Path                                                                                                            |
| ------------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Evaluator          | Explain the source of a decision and why more research is needed  | Public tour, Learning, View source evidence. No account or sample import.                                       |
| Founder or manager | Record a customer observation or create an actionable task        | Home to Working Notes or Create task. No required invitation, integration or tour.                              |
| Researcher         | Find evidence and use it in a hypothesis                          | In enabled Marketing, start from research evidence. In Core, keep observations in Working Notes pending review. |
| Invited teammate   | Find and act on assigned work, or inspect its context as a viewer | Invitation, invited email authentication, accept, Home, Your tasks.                                             |
| Returning member   | Resume a blocked task or follow a recent learning                 | Home attention links, task prerequisites and activity. Preserve direct links and existing navigation.           |

## Access and activation

The old workspace guard checked profile progress after membership. No task, note or board needs an industry, customer definition or channel for access control. A signed-in user now needs a current active membership and a visible organization. The server verifies both. Users without one go to organization creation. Invitations still require authentication with the invited email and explicit acceptance. Selection in Settings is limited to visible organizations, rechecks membership on the server and refreshes the layout.

| New owner, starting at signup | Before 010B | After |
| --- | --- | --- |
| Screens before Home | 10 | 2 |
| Required controls across those screens | 20 | 4 |
| Submit actions through entry | 10 | 2 |
| Submits plus clicks to open the first note editor | 12 | 4 |
| Submits and clicks through a saved note | 13 | 5 |

Count each forward submission once. The old sequence required signup, organization, seven steps and review. The new one ends at organization creation. From Home choose Working Notes, open a note, enter a title and body and save. Add one click from the landing page. Exclude typing, selector changes, focus moves, conditional email verification and login. The 16 profile controls include five selectors and a suggested company name. Keeping valid defaults saves typing. Before counts follow the enforced schemas and navigation, with the block observed in Chromium. After counts follow the actual fresh-account run. These are workflow counts. Retention is unknown.

## Field decisions

A covers authentication, integrity and the current account contract. B creates a usable workspace. C personalizes the reviewed company profile later. D is optional even within that flow. E marks redundant entry requirements. Each profile step remains available from Settings via Company Profile with its existing validation.

| Screen | Classification | Fields and rationale |
| --- | --- | --- |
| Account | A | Email and password authenticate. Full name is required by the account schema for attribution. |
| Organization | B, A | Name identifies the workspace. Server-created identity and owner membership, authenticated user, valid invitation token and recipient match when joining are A. |
| Company | C, D, E | C industry, short description and stage. D primary market, website and Instagram. E typing the name again. Keep the suggested company name editable for a distinct brand. |
| Problem | C, D | C problem statement and startup idea. D affected audience, importance, alternatives and core insight. |
| Product | C, D | C concept, status and value proposition. D capabilities, differentiators and near-term objective. |
| Audience | C, D | C name and description. D attention channels, characteristics, goals, motivations, objections and pain points. |
| Positioning and brand | C, D | C positioning difference and brand status. D category, status quo, desired perception, key promise, reasons to believe, personality traits, communication traits, tone of voice, desired emotions, emphasize, avoid, primary colors and visual direction. |
| Marketing | C, D | C stage, primary channels and primary objective. D secondary objectives, content focus, desired audience action and notes. |
| Competitors | D | Zero entries allowed. Name and type required only per added row. Website, Instagram, relevance and short description optional. Existing IDs must remain scoped (A). |
| Review | C, E | No extra field. Explicit confirmation controls publication. Requiring it to access unrelated work was E. |
| Draft and action metadata | A | Organization, role, step order, edit state, version and conflict checks protect writes. These are never additional signup questions. |

## Resume and recovery

Managers can leave with Back to Home and resume from Company Profile. Non-managers can use permitted features while a profile is unfinished. They cannot enter the editor. No synthetic completion, progress reset or new dismissal record is needed. Unfinished profiles are excluded from composed company context. Optional sections retain their controls and open on errors. Step links still flush drafts. Wait for the saved status before closing. The existing debounce leaves a window where an abrupt close can lose recent edits. Review and conflict resolution keep partial drafts distinct from the confirmed profile. Completed organizations keep their completion state and explicit edit mode. Nothing is promoted to Company Memory automatically.

Signup and login retain contact fields on validation errors. Re-enter the password after a failed submission. No new password storage or confirmation token handling was added. Reopen the original invite after an interrupted join. Use the invited email and request a new invitation from an administrator if it expired. An existing member should sign in to resume. No new account recovery service was added.

## Decisions and follow-up

Keep profile confirmation separate from membership. Use the existing editor for optional guidance and review. No checklist or plugin setup is required to save work.

For research, observe first-time owners creating a task, invitees finding their assignment, researchers tracing a decision and returning members resuming an interrupted draft. Include keyboard users, narrow screens and multiple memberships. Record the first obstacle and whether they can explain which changes were saved. Compare with the existing flow using equivalent tasks.

If measurement is approved, compute counts inside the service from successful saves and existing permission-scoped records. Separate organization creation and profile completion from a member’s first task, saved note or evidence link. Measure elapsed time from verified access and report missing outcomes separately. Group by weekly cohorts with a full observation window. Count another meaningful action on days 1, 7 and 30 separately for the same person and for any team member. Do not infer abandonment from an unfinished draft alone. Use aggregate reports with small cohorts suppressed, no content, URLs, invite tokens or exported identifiers. No telemetry was added and no retention change was measured.
