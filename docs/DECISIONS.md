# Stylus — Architecture Decision Record

## ADR-001 — Stylus Is a Modular Monolith Initially

Status: ACCEPTED

Stylus will begin as a modular monolith rather than a collection of
microservices.

Reason:

- small team
- easier development
- easier Codex navigation
- easier testing
- zero/low infrastructure budget
- current scale does not justify distributed services

---

## ADR-002 — Marketing Is a Plugin

Status: ACCEPTED

Marketing is business functionality and must not become part of Stylus
Core.

---

## ADR-003 — Web Agency Is a Separate Domain

Status: ACCEPTED

The AI Web Agency is a separate business capability.

It may later integrate with Stylus through the plugin architecture.

It must not share unrestricted memory with company/marketing AI.

---

## ADR-004 — Domain-Isolated AI Memory

Status: ACCEPTED

AI memory is scoped by organization and domain.

Initial domains:

- company
- marketing
- agency

Marketing can retrieve company + marketing.

Agency retrieves agency only by default.

Isolation is enforced in code and tested.

---

## ADR-005 — Working Content Is Not Automatically Memory

Status: ACCEPTED

Tasks, whiteboard content, comments and drafts do not automatically become
permanent Company Knowledge.

Explicit promotion is required.

---

## ADR-006 — ModelGateway

Status: ACCEPTED

Business modules and agents never directly call model providers.

All model access passes through ModelGateway.

---

## ADR-007 — Bounded Agent Workflows

Status: ACCEPTED

Stylus does not initially use unlimited free-form agent conversations.

Multi-agent workflows have defined stages and stopping conditions.

---

## ADR-008 — No Mandatory VPS Initially

Status: ACCEPTED

Initial production architecture should avoid mandatory VPS subscription
costs.

Use free-tier/serverless infrastructure where practical.

---

## ADR-009 — Developer Laptop Is Optional Compute

Status: ACCEPTED

The Windows development laptop may perform heavy jobs but is never the
production application server.

Stylus remains usable while it is offline.

---

## ADR-010 — Professional SaaS UI

Status: ACCEPTED

Stylus uses a restrained professional productivity-system design.

Lucide is the standard icon system.

Emojis are not used as interface icons.

---

## ADR-011 — Completed Tasks Are Archived

Status: ACCEPTED

Completed tasks remain in the normal completed view for approximately
14 days.

Afterward they are archived rather than deleted.

Historical task records remain available.

---

## ADR-012 — Repository-Based Codex Continuity

Status: ACCEPTED

Codex sessions must not depend on previous conversation history.

AGENTS.md, PROJECT_STATE.md, CODEX_TASKS.md and /docs are the persistent
handoff mechanism.

---

## ADR-013 — Supabase SSR and Defense-in-Depth Tenancy

Status: ACCEPTED

Stylus uses Supabase Auth through `@supabase/ssr` with cookie-backed sessions.
Next.js Proxy refreshes sessions and provides early redirects, but every
protected server operation independently verifies identity and organization
membership.

Organization isolation is enforced by both reusable server authorization
helpers and PostgreSQL grants/RLS. Initial organization creation uses a narrowly
granted, security-definer database function with an empty search path so the
organization and creator `OWNER` membership are committed atomically.

No service-role client is introduced for normal authentication or organization
operations.

---

## ADR-014 — Structured, Resumable Company Onboarding

Status: ACCEPTED

Company onboarding is persisted as pragmatic structured relational records,
not a questionnaire JSON blob and not AI memory. Company, audience, brand,
marketing and competitor records share an explicit organization boundary, while
an onboarding-progress record controls resumability and completion routing.

Variable founder-supplied lists use bounded arrays where separate entities would
add little value. Audience profiles and competitors remain separate tables so
additional segments and competitors can be added later. Records stay editable
after completion, competitor removal is archival, and only owners or
administrators may mutate authoritative company context.

---

## ADR-015 — Lightweight, Organization-Scoped Task Collaboration

Status: ACCEPTED

The first task system uses one organization-scoped record with one optional
assignee, controlled status/priority, distinct scheduled and due timestamps, and
lightweight comments. OWNER, ADMIN and MEMBER collaborate; VIEWER is read-only.

Completion timestamps are database-managed and idempotent. The primary Completed
view shows the last 14 days, while older completions appear in Archive without
being mutated or deleted. This avoids background archival infrastructure and
keeps historical work intact.

---

## ADR-016 — Database-Native In-App Reminder Delivery

Status: ACCEPTED

Initial task reminders are derived and delivered by a deterministic PostgreSQL
function invoked approximately every five minutes by hosted Supabase Cron. The
processor rechecks the current task deadline, active status, assignee and
membership, then atomically creates an in-app notification and a deadline-
versioned idempotency record.

Notifications are private recipient messages. Activity events are separate,
immutable organization history produced by database triggers. No always-on Node
worker, developer laptop, VPS, external delivery channel or arbitrary stored
redirect URL is introduced. Hosted Cron activation remains an explicit
deployment step.

---

## ADR-017 — Relational Whiteboard Elements with React Flow

Status: ACCEPTED

TASK-006 uses the MIT-licensed React Flow library for canvas interaction while
retaining Stylus-owned rendering, mutation and persistence boundaries. Boards
are reconstructed from independently addressable organization-scoped element
rows rather than one opaque JSON document.

Writes occur at bounded interaction boundaries instead of pointer frequency.
Images live in a private organization-path Supabase Storage bucket and are
rendered through short-lived signed URLs. This foundation deliberately omits
realtime subscriptions, comments and presence so TASK-007 can add collaboration
over a stable authorized element model.

---

## ADR-018 — Bounded Local Whiteboard History with Persisted Transitions

Status: ACCEPTED

TASK-006 undo/redo keeps at most 75 active-element snapshots in the editor. One
snapshot is recorded per completed user operation rather than per pointer event.
Moving between snapshots produces ordinary organization-scoped update, archive
or restore actions, so reload reflects the last successful history state.

This deliberately avoids event sourcing and adds no database schema. Future
realtime collaboration must reconcile concurrent changes separately rather than
treating this single-session history as a shared event log.

---

## ADR-019 — Scoped Whiteboard Realtime and Local Operation History

Status: ACCEPTED

TASK-007 uses one private `board:<uuid>` Supabase Realtime channel per open board.
Postgres Changes are filtered by `board_id` for authorized element and comment
rows. Presence carries only a user identity; presentation comes from the
server-loaded organization member directory. Subscriptions are removed when the
editor unmounts. Pointer movement and presence are never persisted.

Local history stores at most 75 element operation patches. Remote operations do
not enter local history, unrelated remote changes survive local undo/redo, and a
remote change to an active local element waits for the bounded local write. The
persisted row with the newest database `updated_at` wins. This is deterministic
last-write reconciliation, not a CRDT or shared event log.

Comments and mention identities are created atomically by a permission-checking
`SECURITY DEFINER` RPC with an empty search path. The database derives scope,
author, recipients, notifications and activity; shallow replies and organization
membership are relational invariants.

---

## ADR-020 — Hashed Manual-Link Organization Invitations

Status: ACCEPTED

The TASK-007 multi-user QA prerequisite uses application-generated 256-bit
invitation tokens with SHA-256 hashes stored in PostgreSQL. Email delivery is not
fabricated: managers manually share the link until a transactional-email adapter
is configured.

Acceptance is atomic and takes only the token. PostgreSQL locks the invitation
and derives organization, role and expected normalized email. Invitations grant
only MEMBER or VIEWER. Membership removal softly revokes access because existing
business records retain membership provenance foreign keys.

---

## ADR-021 — Trusted Static Plugin Composition

Status: ACCEPTED

Stylus plugins are trusted repository modules registered explicitly at build
time. A validated manifest declares metadata, capabilities, permissions,
navigation, event subscriptions, memory domains and future tool metadata. The
registry rejects duplicate identities and exclusive capability ownership.

Organization enablement is persistent, RLS-isolated availability state rather
than installation of executable code. Disabling hides navigation and denies
guarded workflows without deleting plugin data or history. Plugin handlers run
synchronously in process with structured failure isolation. Core exposes a
public plugin contract and never imports business-plugin private internals.

This decision deliberately excludes marketplaces, runtime filesystem discovery,
remote packages, `eval`, MCP, AI execution, secrets configuration and Marketing
or Web Agency implementation.

---

## ADR-022 — Provider-Neutral, Policy-Gated AI Execution

Status: ACCEPTED

Stylus AI consumers use one server-only ModelGateway with normalized messages,
logical tiers and validated results. Deployment-configured adapters and models
remain implementation details. The initial OpenAI-compatible transport supports
both optional hosted endpoints and local Ollama without requiring either at
startup or in automated tests.

Routing is deterministic and filters organization execution mode, provider
allowlist, required capabilities and estimated-cost budget before invocation.
LOCAL_ONLY can never fall back remotely. Plugin calls additionally require
static registration, organization enablement and a declared capability; manifest
memory domains are trace context, not retrieval authority.

AI runs persist safe operational metadata rather than complete prompts,
responses or chain-of-thought. Provider errors, usage and estimated cost are
normalized. Every request has bounded timeout/cancellation and narrowly bounded
transient retry behavior. Model-produced tool names remain untrusted and can only
resolve through a future authorization-aware trusted tool executor.

This decision excludes agents, memory/RAG, embeddings, autonomous tool loops,
long-running workflows, custom secret vaults and remote laptop networking.

---

## ADR-023 — Canonical Company Knowledge and Explicit Relational Memory

Status: ACCEPTED

Company Knowledge is a typed server-side view of the existing company,
audience, brand, marketing and competitor tables. Those canonical profile rows
are not duplicated into memory merely to simplify AI consumption.

Durable memory uses provenance-aware relational rows scoped by organization and
the controlled company, marketing or agency domain. Human browser operations
can create only company-domain memory through narrow actor-deriving functions;
ordinary deletion and privileged provenance forgery are unavailable. Working
tasks, comments, boards, uploads and AI drafts require a future explicit
promotion workflow and never become memory automatically.

Retrieval is deterministic, indexed and hard-bounded. Core AI may explicitly
request company context only. Plugin requests independently require static
registration, organization enablement, an exact declared capability and a
requested-domain subset of the manifest. Generic Core/browser access cannot
read plugin-private domains.

This decision deliberately defers embeddings, pgvector, chunking, semantic RAG,
document ingestion, web research and autonomous memory writes.

---

## ADR-024 — PostgreSQL-Leased Durable Jobs with Replaceable Executors

Status: ACCEPTED

Stylus uses one organization-scoped PostgreSQL job state machine rather than
Redis or an always-on queue service. Atomic `SKIP LOCKED` claims, leases,
heartbeats, bounded retries, stale recovery, cancellation and narrow lifecycle
functions protect invariants under concurrent executors. A trusted static
TypeScript registry owns executable job types, schemas, provenance and placement.

Short deterministic DATABASE work may run through hosted Supabase Cron; TASK-011
implements only a harmless verification handler. SERVERLESS and EXTERNAL_WORKER
remain replaceable execution classes. Heavy media must not run in PostgreSQL or
be falsely treated as solved by a constrained Edge runtime. TASK-012 will add a
narrow authenticated outbound Windows worker without making the laptop the
production application server.

Jobs do not replace AI runs or memory. Future job handlers use existing trusted
AI/memory APIs, preserving their independent authorization and audit boundaries.

---

## ADR-025 — Brokered, Credential-Scoped Optional Workers

Status: ACCEPTED

Windows workers connect outbound through a narrow hosted Next.js broker. The
worker holds one organization/worker-scoped random credential whose SHA-256
digest is stored; it never receives Supabase service-role or human credentials.
The broker keeps the service key server-only and delegates authorization,
atomic claims and lifecycle transitions to pinned-search-path PostgreSQL RPCs.

This is preferred over anonymous direct RPC access because it centralizes body
limits, rate controls, error normalization and future audit policy without
granting worker functions to public database roles. TASK-011 remains the state
machine. Static handlers prevent remote-shell behavior, and offline workers
leave external jobs durably queued while DATABASE Cron remains independent.

---

## ADR-026 — Marketing Begins as Manual Plugin-Owned Canonical Data

Status: ACCEPTED

TASK-013 introduces five organization-scoped Marketing tables rather than
reusing the Core onboarding competitor table or prematurely creating media,
analysis, agent, or performance schemas. A Marketing competitor may reference a
same-organization Core competitor, but remains a distinct plugin workspace.

All major records use soft archival. Campaign relationships are nullable and
preserve historical references when a campaign is archived. Plugin enablement
gates navigation, routes, reads, and writes without destroying data. CRUD emits
bounded lifecycle activity but never automatically creates memory, AI runs, or
jobs. This provides stable inputs for later tasks without implementing their
automation early.

## 2026-08-27 — Competitor Reel Analysis V1 uses bounded local extraction

Competitor Reels are plugin-owned observations under existing Marketing
competitors and never reuse `marketing_reel_ideas`. V1 accepts manual MP4 upload
only; an optional source/Instagram URL is non-fetching metadata. Private media,
transcripts, and analyses are retained through soft archival, while re-analysis
creates immutable historical versions.

One registered EXTERNAL_WORKER job performs deterministic ffprobe/FFmpeg and
local whisper.cpp work. The credential-free worker obtains only a short-lived
signed URL and persists a bounded schema through claimed-job broker RPCs. Native
commands are fixed repository code with no shell or job-selected
executable/model. Operator-owned executable/model paths are configured locally,
probed before capability advertisement, and never accepted from a job.

AI interpretation remains text-only and goes through ModelGateway after fresh
plugin, membership, and organization-policy checks. OCR, semantic vision,
Instagram acquisition, automatic memory promotion, and Creative Council
generation remain deferred, preserving the TASK-015 boundary.

## 2026-08-27 — TASK-014 transcription respects Windows application control

Manual QA confirmed Windows Smart App Control/Code Integrity blocked PyAV
18.1.0's `av/video/frame.pyd`, preventing faster-whisper from loading. This was
not a download-zone issue. TASK-014 therefore uses one documented local backend:
the official whisper.cpp CLI with machine-readable JSON output. The Python
adapter and Python/faster-whisper/PyAV/CTranslate2 prerequisites were removed.

Stylus never weakens application control. The worker probes the configured CLI
and readable model before advertising the Marketing capability. A missing,
incompatible, or blocked CLI leaves Marketing media jobs queued while Core
worker diagnostics continue. Native binaries/models remain explicit operator
installations outside Git; the repository controls arguments, temp paths,
timeouts, cancellation, output bounds, parsing, and cleanup.

## 2026-08-28 — Reel domain failure follows terminal job state

TASK-014 interpretation continues through the trusted ModelGateway after the
worker persists bounded extraction. Provider failures are normalized and
reported through the existing worker/job lifecycle. Reel and analysis records
are not marked failed while a retry is scheduled; the existing database trigger
owns synchronization when the job becomes terminal. This keeps retry state and
domain state consistent without a schema change. V1 retries the complete native
pipeline, and resumable interpretation is intentionally deferred.

## 2026-08-28 — Ollama receives a compatible projection of structured schemas

llama.cpp rejects JSON Schema string repetitions at 2,000 even though Stylus's
Reel summary bound is valid JSON Schema. Only the Ollama adapter removes
`maxLength` values at that grammar threshold before provider invocation. The
application's original Zod schema remains unchanged and validates the returned
JSON, remote compatible providers receive the original schema, and every call
still uses ModelGateway policy, routing, budget, and run tracing.

---

## ADR-027 — Creative Council V1 is a synchronous bounded workflow

Status: ACCEPTED

TASK-015 uses a Marketing-owned synchronous orchestration service rather than a
new queue, SERVERLESS executor, Windows worker, autonomous agent runtime, or
chat. One active Reel Idea passes through exactly three static tool-free logical
agents in order: Hook Strategist, Script Writer, Creative Critic. A successful
path therefore has exactly three structured ModelGateway calls. The gateway's
existing policy-filtered provider behavior remains authoritative; application
code adds no retry or loop. Every stage has a 90-second timeout.

The workflow snapshots a deterministic bounded projection once: Reel Idea up to
6,000 serialized characters, canonical Company context up to 20,000 characters,
and zero-to-three explicitly selected completed TASK-014 projections totaling
up to 12,000 characters. Competitor projection excludes media, transcripts,
URLs, extraction artifacts, exact primary hooks, CTAs, key messages, and raw
analysis JSON. Durable Marketing memory is neither retrieved nor written.

Runs and successful/failed stages remain immutable structured Reasoning History.
Only all three validated stages create an immutable Reel Brief version. A
service-role-only transition boundary revalidates actor membership, Marketing
enablement, organization references, stage order, requested tier, and AI-run
provenance for start and successful advancement. Failure finalization is also
service-only and can only terminalize the matching creator's RUNNING stage, so a
membership removal during a provider call cannot strand an active run. An
idempotency key plus one-active-run advisory lock blocks accidental
replay/concurrency without preventing a later intentional version. Mid-run user
cancellation and migration to persisted jobs are deferred.

---

## ADR-028 — Creative Council has distinct Create and Ask modes

Status: ACCEPTED

Creative Studio will eventually expose two interaction modes over reusable
Creative Council infrastructure. Create is the bounded production mode proven
by TASK-015: a structured source enters a finite workflow and produces an
auditable persisted artifact, versioned where appropriate. Ask Council is a
future advisory mode: an authorized team question enters bounded intent and
workflow selection, invokes only the relevant approved specialists, and returns
one synthesized team-facing answer.

These modes must not be collapsed into a generic agent-chat abstraction. Ask
Council routes each question to the smallest code-defined finite workflow able
to answer it. It never dynamically spawns arbitrary agents until satisfied,
invokes every specialist by default, or turns internal specialists into fake
human chat participants. Optional specialist contributions, if shown, are
concise structured conclusions. The synthesized answer may include a
recommendation, audience, brand and creative perspectives, evidence,
assumptions, disagreements, risks, and confidence; raw chain-of-thought is never
exposed or persisted.

Future Ask Council context is explicit, authorized, and bounded. It may use
canonical Company context and appropriate Marketing records such as Reel Ideas,
Campaigns, Creative Briefs, Research, Competitors, and completed competitor Reel
analyses. Future Marketing memory requires its own authorized retrieval path.
Manifest `memoryDomains` remains metadata rather than authority, agency memory
remains inaccessible, working data is not promoted automatically, and Ask
Council performs no automatic memory write.

All model execution continues through ModelGateway and logical tiers. Routing
must bound calls, context, cost, latency, and stopping conditions, particularly
for local models and remote budgets. TASK-017 research and TASK-018 performance
learning may later provide evidence through explicit authorized workflows, but
asking a question does not inherently enable external research. TASK-016 should
make specialist contracts reusable by Create and Ask modes; TASK-020 owns the
future Ask Creative Council product and must begin with discovery before its
persistence or UI contract is fixed.

---

## ADR-029 — Strategic Review is a separate five-stage immutable workflow

Status: ACCEPTED

TASK-016 does not expand TASK-015's Hook -> Script -> Critic state machine.
Instead, one exact immutable Reel Brief version enters a separate synchronous
workflow: Audience Researcher, Brand Director, Content Strategist, Challenge
Reviewer and Creative Judge. The maximum is five sequential ModelGateway calls,
with 60 seconds per call and a 285-second overall deadline. There is no
application retry, recursive debate, dynamic agent selection, job or worker.

All nine TASK-016 specialists are static code-owned contracts separated from
workflow and persistence. Trend Researcher, Competitor Analyst, Retention Editor
and Visual Director are registered but unused in Strategic Review V1. Trend and
Competitor may only interpret evidence explicitly supplied by a future
authorized workflow; registration grants no research, media, memory or tool
access.

The workflow distinguishes evidence, inference and assumption and uses bounded
recommendation references. Challenge performs one adversarial pass, never
treats missing support as proof of falsity, and may require external
verification. Judge performs one final pass and must disposition every
challenged reference. These layers reduce unsupported reasoning and surface
uncertainty; they neither expose chain-of-thought nor guarantee hallucination
elimination.

Runs and successful partial stages are immutable and reference ordinary
`ai_runs`. Only Judge success creates a versioned Strategic Council Review tied
to its exact source brief. Database transitions are service-only, RLS-isolated,
same-organization, idempotent and sequential. The browser supplies neither
tenant/actor provenance nor context/model authority. V1 uses bounded canonical
Company context but no durable memory, competitor evidence, external research,
tools or automatic memory writes.

This artifact remains a Create-mode review. It does not define TASK-020's Ask
Council conversation, routing, persistence or UI contract. TASK-017 research
and TASK-018 performance evidence may be supplied only through future explicit
authorized workflows.

## ADR-030 — External research is a bounded durable evidence workflow

TASK-017 uses one exact Marketing SERVERLESS job rather than browser-held work,
the Windows worker, a crawler, or a general agent runtime. After a hosted
enqueue, stable Next.js `after()` execution invokes the shared registry-backed
executor with the trusted persisted job ID. A Vercel Hobby-compatible daily
Cron calls one Node route with `CRON_SECRET` for recovery; each invocation
claims and processes at most one statically registered SERVERLESS job through
the same lease lifecycle.

The immediate and recovery paths never call Marketing handler internals. A
service-only targeted claim uses the same `SKIP LOCKED`, attempt, lease and
concurrency-group invariants as the generic claim. Therefore overlapping
post-response and Cron invocations cannot execute one persisted job twice.

Hacker News retrieval is confined to its code-owned API host. Browser-supplied
RSS/Atom URLs cross one pinned-DNS HTTPS safe-fetch boundary that rejects
non-public resolution and revalidates redirects. Deterministic code owns
normalization, bounds, hashing, deduplication and EVID identifiers. Untrusted
source text has no instruction or tool authority.

Multi-word query inputs use deterministic normalized keyword tokens rather than
requiring a contiguous phrase. Source adapters distinguish successful retrieval
with zero candidates or zero matches from DNS, address-policy, connection, TLS,
HTTP, content-type, size and payload failures. The distinction is stored in the
existing bounded source metadata contract, so no schema change is required and
no sensitive transport detail is retained.

Only retained evidence reaches one maximum trusted ModelGateway structured
synthesis. Reports are immutable and every supported statement must reference
persisted evidence from that run. Research is Marketing working data: it does
not automatically execute either Council workflow or write durable memory.

## ADR-031 — Enrich only matched research sources into typed immutable evidence

TASK-017B deepens the existing HN adapter after deterministic matching instead
of adding a search engine or crawler. At most two matched stories receive native
text, a bounded first-five top-level plus first-listed one-level reply sample,
and at most two unique linked-article fetches. Linked articles reuse the
pinned-DNS HTTPS boundary; a pinned `htmlparser2` dependency performs
deterministic non-browser extraction and paragraph-based chunking. No embedded
link is followed and no JavaScript or extra model call is used.

Separate `HN_STORY`, `HN_TEXT`, `HN_COMMENT` and `ARTICLE_CONTENT` evidence rows
preserve the semantic source of each claim and establish an extensible
provenance contract for future research types. Deterministic native-ID,
canonical-URL and content-hash deduplication precedes EVID assignment. Enriched
evidence is immutable, organization-scoped and linked to the existing durable
run/source record; legacy evidence remains valid.

Retrieval is bounded to 20 seconds and synthesis to 35 seconds inside a
55-second workflow with a five-second completion reserve. The synthesis schema
uses the exact per-run EVID set and hard response cardinality/text limits sized
for the fixed 1,600-token ceiling while retaining defense-in-depth reference
validation. These output limits do not discard or reduce the persisted evidence
provided as synthesis input. Partial enrichment
failures retain useful story/article/comment evidence. One trusted ModelGateway
synthesis remains the maximum and treats every external field as untrusted
quoted data with no tool, memory or autonomous-retrieval authority. TASK-017C,
not this decision, owns future Reddit and bounded web/fashion-editorial source
expansion; social-platform intelligence remains separate.

## ADR-032 — Require parameter-capable OpenRouter routes for structured output

OpenAI-compatible syntax alone does not prove that every routed provider honors
strict JSON Schema. OpenRouter's default provider routing may pass a request to
a provider that ignores unsupported parameters, while `openrouter/free`
randomly selects from a changing free-model pool. Stylus therefore sends
`provider.require_parameters=true` only for structured requests to the exact
OpenRouter host. Generic compatible endpoints and text generation are not given
OpenRouter-specific fields.

The gateway continues to reject malformed JSON and schema-invalid content. It
does not repair JSON, strip fences, retry, weaken Zod/EVID validation or persist
provider content. Production structured workflows should configure a concrete
model that advertises both `response_format` and `structured_outputs`; the model
registry's capability flag is an operator declaration rather than runtime
provider discovery.

## ADR-033 — Fashion intelligence uses deterministic source planning

Status: ACCEPTED

TASK-017C preserves one durable Marketing research workflow and separates
retrieval from intelligence and future creative generation. One controlled
fashion-marketing intent maps in code to at most three source families with
controlled reason codes. HN is conditional on fashion technology. Reddit and
editorial communities/domains are registry-owned; browser input cannot broaden
them.

Reddit transport is default-disabled and uses only approved application-only
OAuth on fixed official hosts. No scraping fallback exists. Curated feed and
article retrieval reuses the pinned-DNS HTTPS boundary; optional general search
is only a narrow provider interface and is not mandatory. This trades source
breadth for terms compliance, SSRF safety, predictable cost and the Vercel Hobby
execution window.

The intelligence layer makes zero or one structured ModelGateway call and
persists one immutable `marketing-fashion-research-report-v1` artifact. Signals
and strategic Content Opportunity Candidates cite exact current-run evidence.
They are not hooks, scripts or Reel Briefs and trigger no Council, memory,
performance-learning or social-platform workflow. TASK-017D owns future
Instagram/TikTok/YouTube/Pinterest discovery.

Source allowlisting and topical relevance are separate controls. Editorial
candidate relevance is deterministic and lexical: low-information domain and
request words never satisfy the gate by themselves, meaningful explicit-term
concepts take precedence, and meaningful question concepts are only a fallback
for generic-only explicit terms. Metadata is gated before article fetch and
extracted article text is gated again. This avoids both irrelevant evidence and
an extra model/embedding call while preserving the existing safe-fetch limits.

## ADR-034 — Social intelligence is official-only and fail-closed

Status: ACCEPTED

TASK-017D extends the existing durable Marketing research job with one common
`SOCIAL` adapter and explicit Instagram, TikTok, YouTube and Pinterest
capabilities. It does not scrape platform HTML, automate consumer accounts,
reuse cookies, evade anti-bot controls, or call reverse-engineered APIs. A
platform without a compliant configured transport returns a bounded unavailable
observation; no fallback transport exists.

| Platform | Official capability relevant to Stylus | V1 status | Reason |
| --- | --- | --- | --- |
| Instagram | Professional-account API with approved permissions; public/hashtag access is review-gated | `APPROVAL_REQUIRED` | No approved Meta app, professional-account OAuth lifecycle or public-content authorization is configured |
| TikTok | Research Tools expose public research data to qualifying researchers | `UNSUPPORTED_FOR_DISCOVERY` | TikTok states commercial users are not eligible for Research Tools |
| YouTube | Data API supports public search, video metadata and comments | `POLICY_DENIED` | Non-authorized API data must be refreshed or deleted under the 30-day policy; immutable Stylus evidence has no compliant lifecycle yet |
| Pinterest | Approved business OAuth and account-scoped API | `APPROVAL_REQUIRED` | No approved arbitrary public-listening/discovery path is configured |

Primary references reviewed on 2026-08-31 were Meta's official
[Instagram API collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api),
TikTok's [Research API overview](https://developers.tiktok.com/docs/en/about-research-api)
and [eligibility FAQ](https://developers.tiktok.com/docs/en/research-api-faq),
YouTube's [search](https://developers.google.com/youtube/v3/docs/search/list),
[videos](https://developers.google.com/youtube/v3/docs/videos/list) and
[developer policies](https://developers.google.com/youtube/terms/developer-policies),
and Pinterest's [access tiers](https://developers.pinterest.com/docs/key-concepts/access-tiers/)
and [authentication](https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/).

The browser supplies only controlled intent, question and terms. The server
derives platform and organization-scoped competitor identities, and the
service-only enqueue validates the persisted plan against active profiles.
Social records retain only bounded public provenance; comment authors are not
stored. Modality validation prevents caption/comment/metadata evidence from
supporting visual claims, and competitor observations require a configured
competitor association.

Ordinary research remains deterministic through evidence persistence and makes
exactly zero or one trusted ModelGateway synthesis call. Media acquisition is
disabled; TASK-014 is not invoked implicitly. No social write permission,
Council workflow, Reel Brief, memory write, TASK-018 or TASK-020 path is added.

## ADR-035 — Separate web discovery from evidence retrieval

Status: ACCEPTED

TASK-017E uses Tavily Search as a fixed-host, server-only candidate-discovery
provider. The choice was reviewed against current official materials on
2026-09-01. Tavily supports a direct Search API, basic search costs one credit,
and the published free tier includes 1,000 credits per month. Its terms permit
API integration with customer applications for internal business purposes.
Google Custom Search is closed to new customers and ends for existing users on
2027-01-01. Brave is technically suitable, but its standard terms restrict
search-result storage unless the selected plan grants explicit storage rights.

References: [Tavily Search API](https://docs.tavily.com/documentation/api-reference/endpoint/search),
[Tavily credits](https://docs.tavily.com/documentation/api-credits),
[Tavily terms](https://www.tavily.com/terms),
[Brave Search API](https://brave.com/search/api/), and
[Google Custom Search status](https://developers.google.com/custom-search/v1/overview).

Provider ranking content, snippets, answers and raw content are never persisted
or accepted as evidence. Stylus requests no answer/raw content and retains only
transient title/URL/publication metadata long enough to perform deterministic
candidate relevance and URL policy checks. A selected URL then becomes a new,
independent request through the centralized pinned-DNS HTTPS fetch boundary.
Publisher robots policy, response type/size/time, redirects, extraction and
fashion relevance all fail closed. This design avoids treating a search vendor
as a content license or SSRF authority.

Only public, non-sensitive concepts derived from the bounded research question
and terms are sent to search. Operators must re-review Tavily terms and obtain
an appropriate agreement before exposing this provider in a customer-facing
commercial deployment beyond the documented internal use. A provider change
must preserve the same fixed-host interface, no-snippet-evidence rule and
independent page-fetch boundary.

## ADR-036 — Performance learning is deterministic, local and append-only

Status: ACCEPTED

TASK-018 records manual Instagram Reel publications separately from immutable
observations. Missing metrics remain NULL and supplied zero remains zero.
Derived values are calculated from unrounded raw observations with explicit
denominators; zero or unavailable denominators produce no rate. Observation age
is classified as EARLY [0,24h), SHORT_TERM [24h,72h), SEVEN_DAY [72h,8d), or
MATURE [8d,+∞), and only same-organization, same-platform, same-horizon values
are comparable.

V1 uses the latest eligible snapshot per content/horizon and the organization
median `SAVE_RATE_BY_REACH`. A baseline needs five content items and a segment
needs three. Segment evidence strength is WEAK for 3–4, MODERATE for 5–9, and
STRONG for 10 or more; these labels are descriptive, not statistical
significance. Derivation is capped at 100 content rows, 500 snapshots and 20
new immutable learning artifacts.

The segment dimension is the existing TASK-017C Content Opportunity taxonomy,
selected explicitly on publication registration. It is never inferred from
free text, research or a model; an absent value stays unclassified. Exact Reel
Brief version linkage remains independent and relational. Learning history
stores the exact supporting content/snapshot/brief references and algorithm
`marketing-performance-learning-v1`; identical evidence is idempotent and new
evidence creates a new artifact.

No AI call or automatic Council, Strategic Review, research, memory or Ask
Council side effect occurs. An official future platform adapter may submit only
a normalized snapshot draft through the same validation/persistence boundary.
Future Council work must deliberately retrieve selected learnings through a
separate authorized bounded projection.

## ADR-037 — Keep Ask Council deterministic, advisory and provenance-first

Status: ACCEPTED

TASK-020 implements Ask Council as a separate advisory workflow rather than a
mode inside TASK-015 Create or a general agent runtime. A controlled intent and
versioned code map choose one to three static specialists; V1 chooses two. They
run in parallel through ModelGateway and exactly one synthesis follows only when
all succeed. The request hard limit is four calls and 55 seconds. Any specialist
failure stops synthesis; synthesis failure creates no assistant answer.

Context selection prefers explicit attachments, then structured relevance, and
uses recency only as a tie-breaker. Automatic Research selection fails closed:
generic domain/action words establish no relevance, at least two exact
normalized meaningful concepts must match, and an anaphoric follow-up may use
only its most recent user message inside the already bounded history window.
Reports and evidence are deduplicated by persisted identity. Canonical Company
context, existing Research/EVID, persisted Performance Learnings and exact
selected creative artifacts are bounded before model execution. Models use safe
request-local references, while real UUIDs are stored in typed
same-organization provenance. External content is untrusted data and
Performance Learning sample, strength, caveat and algorithm fields remain
intact.

Ask Council has no tools, live retrieval, memory retrieval/write, automatic
artifact creation, Strategic Review, performance derivation, job or Web Agency
edge. Conversation data is not memory. This keeps Create and Ask contracts
independently auditable and prevents a question from becoming authorization for
another workflow.

TASK-019 Web Agency Integration is DEFERRED, not cancelled or renumbered,
because the separate `ai-web-agency` implementation is not mature enough for a
stable integration contract. Ask Council has no agency-memory or TASK-019
access.

## ADR-038 — Keep production appearance local and privileged diagnostics server-derived

Status: ACCEPTED

The final production-experience pass treats `#0D98BA` as the canonical brand
token and derives both light and dark semantic palettes from it. Appearance is
a device preference (`LIGHT`, `DARK` or `SYSTEM`) applied before hydration; it
is not organization data and therefore requires no database write.

Privileged account metadata remains server-derived. Team last-sign-in values
are projected through the Supabase Auth Admin API only after OWNER/ADMIN
authorization and only for the current organization's exact member IDs. They
are never exposed to MEMBER or VIEWER roles. Only the authorized nullable
timestamp crosses a small hydration-safe client boundary, where native `Intl`
uses the current browser/system timezone. Organization deletion uses an
OWNER-only, exact-name-confirmed transactional database function. Private
Storage object paths are inventoried from authorized organization records
before deletion and removed by exact path after the database commit; a cleanup
failure can leave an inaccessible orphan but cannot expose or restore tenant
data. Member authentication accounts are intentionally preserved.

Whiteboard collaboration remains ephemeral rather than database history.
Presence carries only slow-changing session identity and determines unique
people on an organization-and-board-qualified private channel. High-frequency
pointer coordinates use throttled Broadcast on that same channel. Realtime RLS
is evaluated when the channel is joined, so policy authorizes only current
members of the exact active board and the Presence/Broadcast extensions; it
does not depend on a future payload. Broadcast omits user identity, and the
receiver resolves its session through current Presence plus the authorized
member directory before rendering. Coordinates are bounded, stale cursors are
removed independently of collaborator Presence, and clients convert between
flow and viewport space locally.
Marketing dialogs and centralized Creative specialist visuals are presentation
changes only; they do not alter existing RBAC, provenance, workflows or model
call limits.

## ADR-039 — Use editorial color and active-set identity allocation for final UI

Status: ACCEPTED

Stylus retains `#0D98BA` as its canonical brand identity while using a darker
derived cyan with white text for accessible light-mode primary actions. A
central token set supplies restrained lilac, mint, cream, coral, pink, lime and
indigo section surfaces with explicit dark-theme counterparts. Shared hierarchy,
spacing, controls and bounded reading measures carry most of the design; color
is reserved for section rhythm, semantic state and human identity.

Home is an organization-scoped read projection over existing tasks, activity,
members, plugin state and Marketing aggregates. It introduces no dashboard
table, synthetic metric or online-presence tracker. Mutation shortcuts remain
role-aware and route through existing application flows.

Whiteboard collaborator colors are allocated centrally from eight curated
families over the current unique active user set. The deterministic algorithm
keeps existing valid assignments, maximizes hue-family separation for new
users, and reuses only after the palette is exhausted. User—not session—is the
identity key, and avatar/cursor/label all consume the same assignment. This is
presentation state only: Presence, Broadcast, RLS, throttling and persistence
contracts are unchanged.

## ADR-040 — Define a neutral V2 workspace and separate immersive Boards

Status: SPECIFICATION DEFINED / IMPLEMENTATION PENDING (2026-11-01)

REDESIGN-001 establishes [Stylus V2 Product Experience](STYLUS_V2_PRODUCT_EXPERIENCE.md)
as the canonical redesign direction. It is documentation only; subsequent tasks
require their own approved scope and verification. It supersedes only ADR-039's
default editorial/pastel section-color guidance for future UI implementation.
Canonical cyan, accessible action variants, real Home data and stable active-set
collaborator identity remain intact. DESIGN_SYSTEM and UI_PATTERNS now define
V2 targets rather than claim the application has changed.

The global IA proposal is Home, Tasks, Boards, enabled Marketing and Settings.
Local Marketing navigation contains Overview, Ideas, Studio, Research and
Campaigns, with discoverable Performance, Competitors, Ask Council and human
Creative Briefs paths. Settings retains current member read rights independently
of manager-only mutations. Every existing URL remains initially; hiding a normal
nav item never becomes authorization. The user-facing Boards name requires no
SQL/table/route rename.

Future workspace routes share a persistent authenticated shell; the board editor
uses an immersive BoardShell outside that chrome with the same server-derived
tenant boundary. Render-only request-scoped context deduplication must preserve
fresh direct-entry/data/mutation checks and RLS. No cross-user cache is authorized.
Performance causes are source-identified mechanisms, not measured latency claims.

Boards stays Core. Native Marketing cards/conversions require documented public
entity resolver/opener/action contracts with plugin and tenant checks; Core must
not import Marketing-private modules. Cards reference canonical objects and exact
artifact versions. Selected-content AI needs a separate bounded approved gateway
workflow; neither selection nor a board insertion grants memory-domain access or
promotes working data into Company Knowledge. Existing private Realtime, Storage,
local operation history and TASK-015/016/017/018/020 contracts remain unchanged.

## ADR-041 — Separate Task list, selected detail and discussion reads

Date: 2026-11-01. Status: Accepted for REDESIGN-003.

Initial Tasks data is a summary projection and member directory, with no comment
bodies. Task selection uses URL query state and native App Router-compatible
history so opening/closing detail retains list context without a full list read.
Direct selection never relies on membership in the visible filtered array.

Read actions validate expected organization/task UUIDs and freshly resolve server
context, then enforce explicit organization/task predicates under existing RLS.
Comment batches recheck task availability, display at most 50 records and use a
timestamp/ID keyset cursor for earlier records. Keyed client boundaries and active
request lifecycles prevent stale responses from crossing selections.

The total summary list stays complete for existing client filtering, archive and
deadline semantics, using deterministic ID-keyset transport batches of 1,000.
Product pagination/filtering may be introduced together in a later bounded task;
silently presenting a first-N list is rejected. Home uses independent bounded
priority arms because its explicitly six-item attention surface needs no complete
history. These changes do not add persistence, change task business rules or
promote working content into Company Knowledge.

## ADR-042 — Expressive auth identity with a static-first SVG boundary

Date: 2026-11-02. Status: Accepted for REDESIGN-003.1.

Quiet work surfaces allow expressive moments of identity at authentication,
onboarding and selected first-run/brand moments. This task implements the
exception only for login/signup; it does not change normal application chrome.
Original abstract contours/planes and sparse geometry replace the workflow-card
showcase. The same composition has authored light/dark palettes, a reduced static
tablet field and a small mobile accent. No generated raster, copied reference
artwork, WebGL, external asset or animation dependency is introduced.

Server-rendered SVG passes through a small presentation-only client wrapper.
Pointer position only drives clamped CSS variables and a soft local line-reveal
mask in finite animation-frame bursts. No ambient loop or velocity effect is
needed. Media/visibility changes cancel movement; reduced motion is also enforced
in CSS. Pointer data is never persisted, logged or transmitted. The art is hidden
from assistive technology and creates no tab stop. Auth business logic, providers,
schemas, return-path validation, RLS and database remain unchanged.

## ADR-043 — Atomic native board ownership and an immersive editor boundary

Date: 2026-11-02. Status: Accepted for REDESIGN-004.

Boards keeps its existing routes/tables and independently addressed world-space
objects. Sections and Groups require real composite tenant/board ownership and
bounded transactions; opaque arbitrary JSON and independent child saves cannot
protect those invariants. Two forward migrations add committed enum values,
minimal parent/lock/template fields, direct-write validation and authenticated
atomic operation/template RPCs. Board row locks serialize both API and direct
writes. One intent touches at most 200 objects; a container owns at most 199
descendants. Nested Sections/Groups are deliberately rejected. Moving carries
children; resizing only changes bounds. No canonical business objects are created.

BoardShell lives outside AppShell, shares verified identity/public plugin
navigation, and never fetches global notification/search UI to hide it. The
account/organization/board/role key clears private client state when authority
changes. Initial reads omit discussion and signing; new read actions reauthorize
bounded comment pages and supported Storage batch signing after the canvas.
URLs stay transient; replacement retains original assets and object identity.
The body-size limit accommodates one existing-policy image, not an unbounded batch.

Local patch history remains conflict-aware. Realtime keeps its private channels,
directory identities, unique people and stable colors. Duplicate/older rows are
ignored, active edits queue updates, and a failed intent changed by a collaborator
requires reload instead of blind replay. No CRDT, offline-durable document,
provider access, plugin-private import or implicit Knowledge promotion is added.
Native entity/conversion/selection-intelligence contracts remain REDESIGN-005 or
separately approved execution scope. See [Boards](BOARDS.md) for implementation
and the explicit limits of local PostgreSQL/browser verification.


## ADR-044 — Cobalt identity, warm work surfaces and self-hosted Geist

Date: 2026-11-03. Status: Accepted for REDESIGN-004.1.

“Calm where people work. Expressive where the product speaks.” supersedes the
cyan-primary and system-font-only portions of ADR-038/039/040 and the SVG art
implementation in ADR-042. Historical records remain historical. Canonical
primary is #4F5BD5; dark actions use a separately tested lighter value with dark
ink. Warm neutral work surfaces remain quiet. Supporting apricot/mint/butter/sky
are editorial artwork roles, separate from semantic states and collaborator
identity. Approved user-supplied blue–coral logos are copied unchanged; theme
variants preserve the actual wordmark. Geist is an unmodified locally served
font from the official package with its SIL OFL license, no runtime CDN.

Auth uses deterministic server-rendered CSS tiles and a small client wrapper.
Finite local proximity easing supplies depth, tilt and directional light/shadow;
no WebGL or continuous React pointer renders are necessary. Reduced motion,
coarse/small screens and hidden documents stay static. Auth logic, schemas,
Board data/Realtime, task behavior, database and domain boundaries are unchanged.
See [Brand](BRAND.md) for sources, tokens and verification.

## ADR-045 — Confirmed-state board recovery, one click-selection authority and bounded previews

Date: 2026-11-03. Status: Accepted for REDESIGN-004.2.

Hosted mutation failures came from two unapplied Boards migrations. The owner
explicitly authorized the configured project as this task's development backend.
Ledger inspection, source review and the supported CLI dry run preceded applying
exactly those two forward files unchanged. A developer read-only diagnostic
makes future schema mismatch explicit; no application action auto-migrates a
database.

Failed optimistic operations restore confirmed document/history state, preserve
received remote work and keep the board usable. Retry uses stable identities;
same-object conflicts require a freshly authorized snapshot instead of page
reload or blind replay. Safe error categories cross the action boundary; raw
SQL/provider bodies do not. Layout state and prior success never substitute for
server authority.

Custom click selection is the only authority for Shift toggles; React Flow
select changes apply only during marquee. This removes competing updates without
replacing the canvas library. Group means manipulation; Section means visible
organization. Properties, Layers, context menus and shortcuts share bounded
native operations and existing ownership. They introduce no second hierarchy or
entity model.

Landing previews are viewport-deferred, freshly authorized projections of at
most 128 deterministic native objects, rendered locally as simplified
geometry/text. Private image glyphs avoid signing for thumbnails. No persisted
screenshots, privileged snapshots, external fetches, tenant-wide cache or new
dependencies are needed. AI and canonical plugin references remain later
explicitly approved work.

## ADR-046 — Stable Board manipulation and bounded social feedback

Date: 2026-11-03. Status: Accepted for REDESIGN-004.3.

Retain React Flow and the bounded atomic document model. Authoritative Board
selection owns click and drag intent; descendants participate in whole-container
movement while only selection roots draw controls. Controlled nodes retain
measured dimensions and unchanged identities, and save state does not remove
resize handles. Local pointer previews persist once on release. Atomic actions
return operation results rather than triggering full editor rendering. A
content-free account/organization-local marker refreshes the landing list on
return. This changes no authorization or shared server-cache policy.

Layers and Properties become independent desktop docks, with one narrow-screen
modal panel. Explicit Layers drops preserve world coordinates and relational
ownership. Guides use a bounded per-gesture index. Three curated content font
families cover sans/serif/mono; application chrome retains Geist. Self-hosted
OFL assets are lazy and introduce no font dependency or runtime CDN.

Social reactions use explicit idempotent state with composite uniqueness,
fresh editor authorization and SELECT-only RLS reads. Counts are recomputed from
authorized records after private realtime events, never trusted increments.
Comment resolution is reversible root-thread state, separate from archival.
Both systems use bounded object projections without loading discussion bodies
or copying content into Board JSON. Small requested emoji feedback is content,
separate from Lucide tool icons. Voting, presentation, attached connectors,
canonical entity cards and AI execution remain deferred. No Board action
promotes Company Knowledge or grants another memory domain.

## ADR-047 — Profiled Board rendering and local projections

Date: 2026-11-04. Status: Accepted for REDESIGN-004.3.1.

Keep React Flow, canonical Board rows and existing bounded atomic operations.
Profiles identify broad host/SVG updates and repeated text-default validation;
optimize those paths rather than replace the editor or change persistence.
Share one local object index, retain structure/search projections while their
inputs are unchanged, and use stable event identities that delegate to the
latest committed callback. Never freeze a role, selection or tenant in a stale
closure or ignore changed callbacks in an unsafe memo comparator.

Retain the desktop Layers tree through collapse/search and use browser offscreen
render containment instead of adding a virtualization dependency. Logical rows,
keyboard navigation and accessible ownership remain available; hidden trees are
removed from focus/accessibility navigation. Existing account/organization/Board
keys discard these local projections. No new shared cache, data model, migration,
authorization shortcut or AI/memory operation is introduced. Measurements and
remaining initial-render/marquee costs are documented in [Boards](BOARDS.md).

## ADR-048 — Board content controls and Group selection context

Date: 2026-11-04. Status: Accepted for REDESIGN-004.3.2.

Extend the existing bounded Board style schema and local font-face assets rather
than add a font package, runtime CDN or global typography change. The curated
registry owns categories and real supported weights. Picker previews only use
already-loaded faces. Shared Board-local popovers stay inside an enclosing
modal's focus boundary and provide consistent keyboard/outside dismissal.

Group drill-in is derived from canonical selected IDs and the existing ownership
index, not persisted or stored in a second object model. First double-click
selects a browser-hit child; later text activation edits it. Keep native z-order,
stable node/event identities, inherited locks and keyboard Layers access. Group
insertion uses the existing atomic operation and expands bounds without changing
child world coordinates. No hierarchy migration, authorization shortcut, shared
cache, AI execution or memory promotion is introduced.

Project quarter-step frame offsets to positive integer CSS layers in the same
index. Browsers reject fractional z-index; leaving those frames at `auto` can
intercept children after a negative persisted reorder. Keep persisted layer
values unchanged and verify both ordered projection and native pointer editing.

## ADR-049 — Visible Board voting, local presentation and color previews

Date: 2026-11-04. Status: Accepted for REDESIGN-004.3.3.

Voting uses one active persisted session per Board and one versioned allocation
slot per participant/allowance position. Board-row locking, fresh editor authority,
slot versions and request identities protect concurrent and delayed requests.
Only scoped RPCs write; SELECT-only RLS protects reads. Ending freezes allocations.
Session revision events on the existing private channel invalidate bounded,
authorized aggregates. No client count, participant name or reaction is authority.
Optimistic projection replaces only the current participant's allocation; failure
removes that overlay while retaining newer remote counts. Per-object subscriptions
keep vote updates outside canonical object/render/history state.

Use `PT409` for an application version conflict. A hosted overlap test exposed
PostgREST retry behavior when a serialization error (`40001`) is deliberately
raised; an additional forward migration replaces only that response code.
Applied migrations remain unchanged. See the
[Supabase explanation](https://supabase.com/kb/troubleshooting/high-cpu-and-infinite-transaction-retries-when-using-custom-error-codes-in-rpc-functions).

Presentation derives local stops from active top-level Sections in persisted
Layers order. It retains the mounted Flow canvas, uses the existing Section-fit
path and restores editor viewport/panels/selection. It neither creates slides
nor changes routes or permissions. Remote content does not refit the viewport;
active Section removal chooses the nearest surviving stop. Fullscreen is optional.

Visual color gestures use a component-local, per-object style preview store.
Pointer movement never writes canonical history or the database. Gesture completion,
HEX submission or normal outside dismissal commits one existing operation;
Escape restores the latest confirmed color for the unfinished gesture. Existing
HEX-alpha fields encode opacity and transparent Shape paints. A Board-local
popover floats left of Properties when space permits and stays inside narrow
modal focus scopes. Native EyeDropper is explicit and feature detected. Board
sampling is deferred because it needs a separate canvas input/sampling contract.
No shared cache, provider access, AI execution or Knowledge promotion is added.

Voting projections use private `POST /api/boards/voting`, rather than the client
Server Action queue. A production trace showed background read actions delaying
Board saves. The route delegates to the same fresh tenant/membership/active-Board
check and bounded aggregate projection. It caps streamed JSON at 16KB, checks the
browser Origin against the received Host (including port), emits private/no-store
responses and exposes no mutations. The client validates output, applies a
20-second timeout and discards stale generations. This changes transport, not
read authority. Voting start/cast/end remain Server Actions and scoped RPCs.

## ADR-050 - Public native entity references and recoverable domain creation

Date: 2026-11-04. Status: Accepted for REDESIGN-005 implementation.

Core owns a bounded entity-reference/provider/projection/opening contract. A
trusted static application host composes Core Tasks and Marketing-owned adapters,
checking declared plugin read capabilities. Core Boards import no private
Marketing implementation. Browser metadata is declarative; it cannot execute
plugin UI or provider code. Live domain objects resolve current authorized state;
Evidence binds its exact immutable row/run/EVID identities, not an invented
version or a mutable latest-record lookup.

Native cards store references only. Current projections live in a Board-local
store outside document/Flow state and are grouped in batches of at most 50.
Fresh server membership, active-Board, plugin and entity checks plus RLS govern
every data boundary. Focus/explicit refresh purges projections before loading;
visible-tab polling bounds ordinary staleness at 30 seconds without per-card
subscriptions. Unavailable titles/openers are removed from cards, Layers and
search. Generic geometry/lifecycle remains usable for existing unavailable cards;
new insertion/duplication/paste requires fresh target authority.

Canonical creation and Board linking are separate domains. A durable own-creator
receipt reserves target/card UUIDs and the reviewed bounded input/source mapping.
Domain RPCs atomically create the real Task/Idea/manual Note plus the receipt's
CREATED marker, preserving existing validation, lifecycle and activity triggers.
Link failure/reload reuses those identities. Deleted targets are not recreated;
archived Board cards are not resurrected and newer collaborator rows are not
overwritten by recovery. Board deletion retains canonical targets and nulls its
receipt association. Receipt mutation is denied outside bounded RPCs.

Manual Research Notes already exist and receive a conversion-only provider,
remaining distinct from immutable Research Evidence and permanent Knowledge.
Source objects remain by default; optional replacement and native vote eligibility
are deferred. Generic editor mechanics/design, voting and presentation remain
frozen. No AI execution or automatic memory promotion follows entity insertion,
resolution, opening or conversion. See [Native entities](NATIVE_ENTITIES.md).

## ADR-051 - Explicit startup experiments and reviewed learning

Date: 2026-11-10. Status: Accepted for REDESIGN-006 implementation.

Marketing owns Hypothesis, Experiment and human Learning records. Existing Content
Opportunities remain immutable report candidates and deterministic Performance
Learnings keep their metric-specific meaning. Typed tenant-constrained joins
connect exact research provenance and canonical execution. A completed Experiment
freezes evaluation, source identities and evaluated statement. Qualitative criteria
and Inconclusive results are valid. Optional Learning and Hypothesis status changes
are explicit parts of one atomic evaluation, never inferred.

Permanent Company Memory stays a separate preview/edit/confirmation. Marketing
validates its source and delegates to Core's public human company-memory contract.
A tenant-scoped creation key makes retry duplicate-safe without overwriting
content or recreating archived memory. Nothing broadens memory-domain access or
adds model execution.

Native providers/conversions extend the existing public registry and receipts.
A reviewed provider preview maps a freshly authorized native source to bounded
fields. Old plaintext target guards remain distinct from the new native guard.
Canonical creation/receipt and Board linking retain separate recovery steps.
A public provenance host resolves the canonical target before requesting bounded
trusted-plugin backlinks. Core has no private Marketing imports; generic Board
mechanics remain frozen. See [Growth and learning](GROWTH_LEARNING.md).

## ADR-052 - Core delivery relationships, working Notes and recoverable setup

Date: 2026-11-10. Status: Accepted for REDESIGN-007 implementation.

Task prerequisites are bounded tenant-constrained edges with serialized cycle
checks and derived blocked state. A minimal optional Milestone captures delivery
date/ownership and progress from existing Tasks. Goals are deferred: Company and
Campaign objectives, Experiment criteria and Milestones cover the demonstrated
need without another planning hierarchy.

General working Notes are a separate Core entity because Company Profile, Memory,
Marketing Research Notes/briefs and Board text have different lifecycles. Notes
provide safe plain Markdown, bounded metadata search, explicit Core links and a
live native provider. Durable Company Memory requires an edited confirmation,
exact reviewed revision and organization-scoped create-once key. Note editing,
Task completion and Milestones never promote Memory automatically.

Home receives generic authorized attention from a trusted composition host;
Marketing owns its projection and exact provenance. Core has no plugin-private
schema dependency. Detail/prefetch behavior must preserve bounded list payloads.

Manager-only raw setup drafts remain outside canonical Knowledge. Debounced
saves do not advance progress. Continue atomically validates/commits profile rows,
progress and draft removal. Revision checks plus explicit conflict resolution
preserve shared editing intent. Input arriving during hydration is dirty until a
server acknowledgement, never inferred to be persisted from current DOM values.
Review return paths, invited-user bypass and existing management roles remain.
Core execution does not change Board mechanics, AI workflows or notifications.
The explicitly approved UI/input exception is recorded in ADR-053.
See [Core execution](CORE_EXECUTION.md).

## ADR-053 - Shared selects and bounded Board input/overlay corrections

Date: 2026-11-10. Status: Accepted for the explicit REDESIGN-007 continuation.

Extract the generic existing Board popup and stable event hook into public UI;
retain Board panel/focus settings in a compatibility wrapper. Normal form selects
use that layer with native payload/change-event preservation and unchanged option
sets. Modal popups compensate translated host coordinates and handle Escape
before their enclosing sheet. Core never imports a Board-private UI primitive.

Context menus measure actual viewport bounds outside canvas transforms. Pointer
opening has no synthetic active item; keyboard opening remains navigable. Adjacent
hover/tap submenus retain transfer stability, independent flipping and Right/Left/
Escape navigation. Focused-node Delete/Backspace delegates to existing atomic
archive/history, with editing, lock, ownership and read-only guards. Native-card
hierarchy changes presentation only. No new migration, generic editor redesign,
entity contract, selection mechanic, voting, Presentation or model execution is
authorized by these fixes. See [Core execution](CORE_EXECUTION.md).

## ADR-054 - Ephemeral creation feedback and authorized page metadata

Date: 2026-11-10. Status: Accepted for the small post-REDESIGN-007 polish.

Creation feedback belongs in a local screen-space overlay; live drawn geometry
uses the existing world conversion and guide engine. A six-pixel drag threshold
keeps simple click insertion. Only pointer release delegates to existing atomic
creation/history. Existing ellipse/rotation fields support Shape and Line/Arrow
drawing without a migration. Section containment is unchanged. Image files and
blob thumbnails remain local until explicit placement; drag-sized images and
center-origin modifiers are deferred. Only new Shapes consume visible theme
defaults; persisted authored colors are never migrated.

Use Next metadata and a shared bounded plain-text helper for meaningful tab
titles. A Board name is obtained only through current workspace authority and
an active tenant/RLS-filtered record. React memoization shares that row within
the render request; no global cache or additional entity payload is introduced.
No transient save/count states or invented detail routes enter titles.

Placement cursor stability follow-up: use fixed dual-tone SVG paint in the
screen-space placement layer instead of native crosshair/text/copy cursors, which
can vary with browser/OS settings. A 20px indicator has a dark centre and white
halo in both themes, independent of content and delayed theme resolution. Native
cursors are hidden only within placement; ordinary UI/dialog cursors remain.
Unmounting the layer resets the cursor without global document cursor overrides.

## ADR-055 - Optional integrations as explicit execution context

2026-11-11 · REDESIGN-008 direction; acceptance closed in REDESIGN-008.1.

GitHub, Drive and Calendar remain external systems. Core stores bounded references
on canonical work rather than copying files, code, calendars or business records.
Reuse existing entity authority through the trusted plugin host; a migration-only
target registry repeats tenant/plugin/read/edit boundaries in SQL. Marketing
registers targets without a Core-private import. Generic Boards remain unchanged.

GitHub is organization-scoped, manager-configured App access with explicit
repository selection. Temporary user OAuth proves the App/user intersection before
restricted installation tokens are issued. Drive and Calendar are separate private,
organization-bound user connections sharing Google client setup, with independent
grants/health. Explicit metadata links never change provider permissions or allow
browsing another user's Google account. Disconnect reliably clears local secrets;
remote App-grant revocation remains available at the provider.

No encryption/OAuth helper existed. Use Node AES-256-GCM, per-record authenticated
identity, fresh nonce, version/key ID and server keyring separate from persistence.
One-time ten-minute OAuth state binds browser, actor and current organization,
with S256 PKCE and fixed callbacks. Credential/state/cache/receipt tables remain
service-only. Connection generations reject late refresh/callback/cache writes.

Metadata loads after Core content in bounded batches/pages. Pickers debounce and
paginate fixed metadata fields; GitHub GraphQL avoids source/patches and full issue
bodies. Server/client freshness is at most 60 seconds, with focus expiry and
explicit refresh. Failure suppresses old titles. No polling, webhooks, sync
platform, provider analytics, content ingestion, new AI or Memory writes.

Only confirmed Calendar event creation is a provider business write. It requires
a dated editable Task/Milestone/Experiment and owned calendar. Account-bound input
receipts, one pending intent per scope and exact event IDs recover lost responses
and link failures, including after reopening. A definitive invalid request may be
corrected; an unknown outcome retains its identity. Date changes and unlink never
synchronize or delete provider events. Home's existing attention hierarchy stays
focused; the optional upcoming Home widget is deferred. The Calendar picker shows
a bounded upcoming window instead. External Board cards and all other providers,
automatic ingestion and integration-powered AI remain deferred.

## ADR-056 - Public beta verification and independent Task reads

2026-11-15 · REDESIGN-009, release gates remain open.

Original repository code uses AGPL-3.0-only. Retain canonical license text and
third-party/font notices; contributors retain copyright with inbound licensing
equal to outbound licensing. Modified network deployments must offer their exact
corresponding source. The optional server-only `STYLUS_SOURCE_URL` supplies the
member-visible source link; it accepts credential-free public HTTPS links only.

Release verification has distinct layers: isolated PostgreSQL with real pgcrypto
and pgTAP; native Supabase/Auth/Storage/Realtime tests; and authenticated browser
checks. A passing isolated layer never certifies the others. WSL/virtualization
must not be enabled on the current Windows host after its boot failure. The
Docker-dependent full local authenticated clean-install gate remains pending.
GitHub CI prepares a fresh isolated native stack, without a hosted project or
repository credentials; remote execution remains a separate required gate.

Task lists retain all matching summaries but render an initial 50 rows and an
explicit progressive-display action. Read-only detail, discussion, execution and
provenance use independently authorized private/no-store GET requests, following
the existing Board voting read separation. Mutations remain Server Actions. Each
read verifies current identity and organization, then retains existing entity
authorization; layout state and a client organization ID confer no authority.
No cross-request user cache, persistence model, provider call or new business feature is
introduced. Actual before/after transport measurements remain required.

Platform default grants are part of the isolated security fixture. This exposed
overbroad original Board table grants; a new forward migration removes them and
restores explicit column grants. Preserve the applied SQL, legitimate upload IDs,
RLS and atomic RPCs. Anonymous table reads now fail before RLS with 42501; existing
denial tests require this stronger outcome. Full SQL/upgrade tests pass; hosted
deployment remains separately recorded, never inferred from isolated success.

Public error recovery uses shared, original, static artwork and safe messages.
Unexpected errors expose a real reset action without serializing exceptions.
Unknown top-level routes can reach the public 404; every implemented application
route root remains covered by the session proxy inventory regression test.

Board collaboration subscriptions retain stable identity across equivalent RSC
refresh objects. A component-local canonical directory and primitive account
identity prevent each successful save from tearing down the private channel.
Actual role/directory/account/organization/board changes still replace it; no
shared user cache or authority change is introduced. PostgreSQL comment cursors
retain their timezone offset and microsecond precision during bounded pagination.

## ADR-057 - Atomic owner-confirmed tenant deletion

2026-11-15 · REDESIGN-009; hosted application separately approved and verified.

The original owner/name-confirmed organization RPC succeeds only for empty
tenants. The actual fictional demo reproduces membership FK ordering failure;
immutable child tables also lack a root organization cascade. A populated
permanent regression fails before the repair. Forward migration `20261115000200`
adds the missing validated root lifecycle edges and makes existing tenant
references deferrable, retaining composite columns, referenced keys, update
actions and initial checking modes. RESTRICT becomes NO ACTION with the same
commit-time invariant. No existing records change on deployment.

The existing RPC retains authentication, row locking, active OWNER authority and
exact-name confirmation. It defers references during its single bounded cascade
and validates them before return. Immutable Research, Performance and Council
triggers permit DELETE only after the actual parent organization is absent;
normal updates/deletes remain rejected. No client flag, trigger disabling,
provider call, generic arbitrary-table action or weaker RLS is introduced.
Organization lifecycle ownership is a database contract shared with plugins;
Core application code imports no Marketing persistence. Deployment must fail on
unexpected existing orphans instead of silently repairing or deleting them.

Permanent SQL coverage now deletes populated Core and immutable-domain fixtures,
preserves unrelated organizations/accounts, and checks validated lifecycle/FK
invariants. All original role, tenant and immutability denials remain enabled.

## ADR-058 - Direct CircleCI machine release verification

2026-11-16 · REDESIGN-009; owner-selected alternate CI path, remote acceptance pending.

Use `.circleci/config.yml` directly rather than CircleCI's GitHub Actions
compatibility layer. One Ubuntu 24.04 machine VM provides direct Docker sockets,
volumes and loopback networking. The pinned Supabase CLI uses ordinary Docker;
the experimental native runtime is disabled. Keep GitHub Actions supported and
retain every release gate. No linked backend, application credential, optional
provider, local Windows Docker or virtualization change is required.

Before SQL tests, verify a fresh stack, all repository migration versions, real
platform prerequisites and an explicit local postgres connection. Inspect worker
table grants and fixture privileges instead of modifying RLS for an unclassified
compatibility-run denial. Add real password-grant Auth JWT checks for the existing
fictional OWNER/MEMBER/VIEWER accounts; public-key user sessions enforce role
assertions. Auth account administration remains separate; team setup uses owner
invitations and each user's acceptance, operational fixtures use owner APIs, and
synthetic evidence uses only existing bounded service RPCs cancelled before
synthesis. Read-only administrative inventory never becomes a fixture-write
bypass. Real seed/cleanup round trips verify exact absence and unchanged control
content before release acceptance. An always-run final step stops only the
job-owned local stack. Official
configuration validation is not proof of a successful remote release run.

## ADR-059 - Separate membership from company profile progress

Accepted for the usability branch. Server-verified active membership and an RLS-visible organization authorize entry. Profile completion controls publication of company context. Managers can resume the existing sequenced forms. Members can do permitted work independently. Switching organizations requires a fresh membership check, a server-set selection cookie and layout invalidation. No change to grants, row policies, stored progress or plugin permissions.

## ADR-060 - Request-local task reads and membership composition

Accepted for TASK-010C. Keep proxy validation and server identity verification separate. Use the existing membership foreign key for the current organization read. A read-only task handler may share verified promises within one invocation. No mutation, credential or result is cached across requests. Keep operational limits optional and local to each instance. [Measurements and boundaries](PERFORMANCE.md).
