# TASK-010 dependency security

The npm workspace lockfile is authoritative. Verification used Node 24.22.1 and npm 11.19.1 on Windows. CI uses Node 24.22.1 and npm ci. The baseline audit reproduced 14 vulnerable package entries (one critical, four high and nine moderate). The production-only audit reported three (two high and one moderate). These totals include packages affected through dependencies.

| Path | Locked remediation | Exposure |
| --- | --- | --- |
| Web → htmlparser2 → domutils | htmlparser2 10.0.0 → 12.0.0, domutils 3.2.2 → 4.1.2 | Runtime external editorial HTML. domutils through 4.0.2 was affected. htmlparser2 12 requires Node 20.19 or later and supports the project's Node 24 baseline. The article extractor still uses parseDocument and the DomUtils DOM traversal exports. Bounded fixtures cover malformed markup, entities, title extraction, omitted end tags and boilerplate removal. |
| Web → fast-xml-parser | 5.12.0 → 5.12.2 | Runtime RSS and Atom ingestion. The advisory covers versions through 5.12.0. Feed retrieval retains bounded fetches, DOCTYPE/entity rejection, XML validation and disabled entity processing. Fixtures cover RSS and Atom text, CDATA, attribute and identifier preservation, and malformed XML. |
| ESLint → cross-spawn | 7.0.6 → 7.1.2 | Development and CI process spawning. The highest advisory cutoff in this chain was 7.1.1. |
| eslint-config-next → typescript-eslint family → minimatch and semver | TypeScript ESLint 8.72.2 → 8.77.0, minimatch 10.2.6 → 11.0.28, semver 7.8.5 → 7.8.6 | Lint and build tooling. The parent now selects a minimatch release above 11.0.7. Existing minimatch 3.1.5 copies sit outside the reported ranges. |
| ESLint plugins and Babel → semver | 6.3.1 → 6.3.2 | Development and CI. Sharp already used semver 7.8.6. |
| jsdom → parse5 and ws | parse5 8.0.1 → 8.1.1, ws 8.21.3 → 8.23.4 | DOM tests. The patched floors are 8.1.1 and 8.23.0 respectively. This ws copy is not the hosted Supabase Realtime transport. |

npm's dry run proposed updates in the existing toolchain ranges and required explicit changes to the two pinned parser packages. Applied those parser upgrades and the compatible audit fix. No forced fix, overrides, lint config changes, database changes or hosted changes. Regenerated the dependency license inventory from the reviewed lockfile.

Advisory references include [domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [fast-xml-parser](https://github.com/advisories/GHSA-7cfw-w2rf-f3jc), [cross-spawn](https://github.com/advisories/GHSA-w3gc-668g-rf8f), [minimatch](https://github.com/advisories/GHSA-c859-jr93-m5j4), [semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6), [parse5](https://github.com/advisories/GHSA-wp8c-jm64-5g84) and [ws](https://github.com/advisories/GHSA-37g9-w4hg-h9qr). Upstream parser releases are [htmlparser2 12](https://github.com/fb55/htmlparser2/releases/tag/v12.0.0) and [fast-xml-parser 5.12.2](https://github.com/NaturalIntelligence/fast-xml-parser/releases/tag/v5.12.2).

## Verification

- npm ci succeeded. Subsequent live full and production-only audits both returned zero. No advisory was waived. npm warned about ESLint 9 support status and the existing unrs-resolver install-script policy. Lint passed with the currently pinned toolchain.
- All 1,648 automated tests passed, including route contracts and the new parser regression tests.
- Production build, lint, type checking, formatting, documentation links and license inventory checks passed. Gitleaks passed for the candidate tree and reachable history.
- Isolated database tests passed 1,138 assertions across 30 suites, and the upgrade check passed.
- All 33 browser cases passed across Chromium, Firefox and WebKit. An additional fictional workspace switch confirmed the deep link to a note in a different organization remained unavailable until switching back. The installed ws version passed a loopback echo and ping/pong check.
- Hosted Realtime, signed media, mail delivery and provider credentials remain preview checks. The native isolated stack does not provide those hosted services. No tests targeted production.
