# MSPVendorSec

[**MSP VendorSec**](https://www.mspvendorsec.com/) helps managed service providers compare how vendors handled incidents, check affected products and find public notification channels.

[Compare incident responses](https://www.mspvendorsec.com/compare/) · [Incident index](https://www.mspvendorsec.com/incidents/) · [Research a vendor](https://www.mspvendorsec.com/research/) · [Contribute](CONTRIBUTING.md) · [Agent instructions](AGENTS.md)

## Start with a public source

The [research guide](content/research.md) is the source for the contributor page and [llm.txt](https://www.mspvendorsec.com/llm.txt). Use public information only. Check the article in a signed-out window. Never use a private ticket, even if redacted. Every public GitHub commit, issue and pull request is visible before the site builds.

On 30 December 2026 the directory contained 556 listings, 256 notification channels and 190 distinct public events. The [132 profiles](https://www.mspvendorsec.com/#profiles) include the 100 MSP-focused vendors and 32 additional vendors reviewed because of documented incidents. [Compare responses](https://www.mspvendorsec.com/compare/) across 36 vendors and 84 cases. A shared incident can appear in more than one review, and a supplier precaution is excluded from event totals. An empty history is a gap in coverage. See the [29 December review](docs/review-2026-12-29.md) for the earlier baseline.

The [independent source review](https://www.mspvendorsec.com/coverage/) connects all 37 summaries and 250 visible alerts in the dated [MSP Incidents](https://mspincidents.com/#alerts) snapshot to event IDs or exclusion reasons. Some reports cover multiple findings. A service interruption, a patch or a press mention alone cannot establish a breach. A known exploited vulnerability concerns attacks on the product. Read the scope attached to each vendor before drawing conclusions.

The directory includes 45 Microsoft CSP distributor records and 97 password management records. These groups can overlap with the detailed profiles. Search for a product or distributor name and check the reported region, status and sources before matching it to a deployment.

Build locally for the full directory, related-brand links, searchable notification routes, severity and hosting filters, and annual incident charts. The build also creates a standalone HTML guide and a spreadsheet-ready incident CSV.

The editable records live in [content](content/). One Node build renders the directory, individual vendor pages, a portable guide, Markdown, JSON, CSV and the existing read-only REST and MCP interfaces. No authoring database, browser session or vendor API credentials are required.

## Publish a change

The `main` branch of this repository is the source of truth. [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) watches that branch and deploys [www.mspvendorsec.com](https://www.mspvendorsec.com/). There is one production deployment path. GitHub Pages and a second deployment workflow are unnecessary.

1. Edit the Markdown or YAML under [content](content/). Check that every claim and link is suitable for public release. The repository itself is public, so perform this review **before pushing**.
2. Run `npm run check` and inspect the changed page or export locally. Push or merge the reviewed changes into `main`.
3. Cloudflare runs `npx wrangler deploy`. The [Wrangler configuration](wrangler.jsonc) runs `npm run check` before upload. A failed check leaves the previous deployment serving traffic.
4. Check the Cloudflare build for that commit. Compare `git rev-parse origin/main` after fetching with the `X-Directory-Revision` response header from `curl -sSI https://www.mspvendorsec.com/api/v1/meta`. If an update needs reverting, revert its commit on GitHub and let the same build run.

Publish vendor announcements, official subscription routes and attributed public reporting. Keep client records, correspondence, personal contact details, credentials and signed or private links out of the repository. [Public content checks](scripts/public-content.mjs) catch common mistakes. They cannot determine whether a claim is public or a source is trustworthy.

## Build and read

Use a local, unsynced checkout with Node.js 22 or later. In Windows PowerShell, use `npm.cmd` if the shell blocks the npm script.

```sh
npm ci --ignore-scripts
npm run rank
npm run check
npm run preview
```

Install once per lockfile change. The build itself reads local files only. `npm run check` builds, loads the generated Worker as an ES module and runs the test suite. The optional preview binds to a loopback address and prints its URL. Rebuild and restart after editing. Stop the preview with Ctrl+C. Open `preview/MSP-vendor-profiles.html` directly for a portable reading copy. Its references need internet access. Printing that file includes every featured profile. `preview/MSP-incidents.csv` contains the same events as `/incidents.csv`, with a UTF-8 marker for spreadsheet readers. Both CSVs have one row per event.

## Make a change

| Task | Edit | Example |
| --- | --- | --- |
| Correct a company name, alias, notification channel or attributed reach | `content/vendors/<id>/vendor.yaml` | [Pax8](content/vendors/pax8/vendor.yaml) |
| Update a company, dated size estimate, product family or history review | `content/vendors/<id>/profile.md` | [HaloPSA](content/vendors/halopsa/profile.md) |
| Add a public incident or update its evidence | `content/incidents/YYYY-MM[-DD]-slug.md` | [One event affecting two vendors](content/incidents/2019-02-vsa-manage-gandcrab.md) |
| Review a distributor or password management product | Check `csp_provider` or `password_manager` in the vendor YAML and cite the identity evidence | [TD SYNNEX](content/vendors/td-synnex/vendor.yaml) and [Vaultwarden](content/vendors/vaultwarden/vendor.yaml) |
| Register a discovery list and its provenance | [discovery.yaml](content/discovery.yaml) | Reuse a `source_id` across listings |
| Add or revise a response case | `content/vendors/<id>/response.md` | [ConnectWise](content/vendors/connectwise/response.md) |
| Select vendors for comparison | [Comparison list](content/comparisons/rmm.yaml) | Use a profile with sourced response cases |
| Correct a public source match | [Source review](content/coverage/msp-incidents.yaml) | Map to stable incident IDs |
| Update the public research workflow | [Research guide](content/research.md), [copyable prompt](content/research-prompt.md) | Keep the HTML and text in sync |
| Change the scope of a directory review | [directory.yaml](content/directory.yaml) | Review date, canonical origin, profile limit |
| Change the selection explanation or reader instructions | [methodology](content/methodology.md), [agent guide](content/agent-guide.md), [prompt](content/monitoring-prompt.md) | Keep claims in sync with [the selection rule](scripts/catalogue.mjs) |

A folder name is the vendor ID. A dated filename without `.md` is the incident ID. Keep those stable when facts change. Choose the date of the event or use `date_basis: notice` for the notice that establishes the event or confirms exploitation. Prefer month precision to an invented day. When a later notice supplies an exact date, preserve the original reference and add the detail in the summary.

### Retire a vendor

Keep retired vendor folders in `archive/vendors/` and their single-vendor incidents in `archive/incidents/`. These files stay out of the build. Check the archive before importing a vendor list. Preserve shared events for the other affected vendors and check the next profile with `npm run rank`.

### Start a record

These examples print drafts. Omit `--print` to create a file once. The command never replaces an existing file. Replace every `FILL_ME`, verify the date and cite actual sources before building.

```sh
npm run new -- incident connectwise,kaseya 2025-01-15 example-notice --print
npm run new -- vendor example-vendor "Example Vendor" channelcon --print
npm run new -- profile pax8 --print
npm run new -- response veeam --print
```

1. For a new event, check existing files by product, campaign, date and aliases. Update an existing record if this is a follow-up. Otherwise create a draft for one or more comma-separated directory IDs. Describe each affected deployment under `affects`. A single file supplies all linked histories. Set `severity` to `critical`, `high`, `medium` or `low` using [the impact criteria](content/methodology.md). Use `severity_reason` for a concise evidence-based explanation. Rate the whole incident once and describe each vendor’s actual role. Use `status` for confirmation and uncertainty. For a shared event, optionally list vendors linked solely through an integration in `integration_only`. For tools used by attackers during an incident at another product, put the tool vendor IDs in `misuse_only`. Keep these two lists separate and leave at least one directly affected ID in `affects`. The table and CSV count the primary incident once. See the [MSPbots integration example](content/incidents/2026-12-25-mspbots-integrations.md) and the [PaperCut tool misuse example](content/incidents/2023-05-11-papercut-intrusions.md).
2. Use `vendor` for a name you verified on a discovery list. Supply its actual source ID. Verify `listed_name` and the category. A listing establishes a name only. Add channels with stable vendor-prefixed IDs from official sources. Copy the shape from a reviewed YAML entry. Leave recipients and feeds null when unknown and set `notification_delivery_tested` only after an actual test.
3. For a detailed profile, run `npm run new -- profile <id> --print`. A ranked vendor needs sourced reach data. For a listed vendor outside that cohort, the draft includes `selection: incident` and the build requires a linked event. See [Veeam](content/vendors/veeam/profile.md). Generated drafts contain a staff field. Omit the whole field if there is no credible figure. Transfer any verified `product_hint` names into sourced groups and remove that hint from the vendor file. Write a brief Markdown introduction below the YAML.
4. Run `npm run check`. Inspect the affected HTML, Markdown and JSON views, including product scope, source dates and the spelling of names. No manual counts, export edits or deployment steps are needed.

### Tag hosting

- In a profile, set `hosting` for every product group. Split groups with different hosting options. Put the distinction in `hosting_note` and provide `hosting_sources` with URLs to deployment or architecture documentation. The build derives the portfolio options. Keep the group's own product link.
- In an incident, set `hosting` from evidence about that event. Explain the scope in `hosting_note` and cite the disclosure in `sources`. Keep a single record if both models were affected. A general patch release, precautionary outage or integration warning cannot establish which deployments were affected.
- Use `cloud` for a service the vendor or supplier hosts, `self-hosted` for an application the customer or MSP hosts, including in its own cloud subscription, and `both` for evidence of both. Use `unknown` when hosting is relevant but unspecified, and `not-applicable` when no hosting environment is implicated.
- Compare [CIPP deployment options](content/vendors/cipp/profile.md) with the [VSA on-premises incident](content/incidents/2021-07-02-kaseya-vsa-ransomware.md). The deployment of a local agent alone does not determine who hosts the server.

### Evidence and selection

- Read the [editorial criteria](content/methodology.md) and [field definitions](contracts/records.yaml). Use public HTTPS evidence. Label third-party reporting and uncertainty. Link official updates when available. Avoid internal client information and unverified allegations.
- Select MSP platforms and marketplaces with `unit: msps`. For other dedicated MSP software or services, verify the MSP fit and use `focus: msp-service`. Prefer a sourced provider count. Otherwise use `partners`, `customers`, then `employees` in that order, using the lower bound of a staff range. The build sorts each group independently by descending `reach.value` and then vendor ID. Include dates or regions in `reach.context`. Describe the audience in `reach.note` without repeating the figure. The HTML shows an MSP bar only for `msps`. Incident totals never affect priority.
- Add a documented related brand to the full profile's `aliases`. If it also has a directory listing, an unambiguous match on its name or ID produces `related_profile_id`. The brand keeps its existing ID and channels. Check that the linked profile identifies which products each event involved. A stack lookup prefers the direct name or ID over an alias.
- The first `profile_limit` entries from `npm run rank` require profiles. A profile with `selection: incident` stays published independently and has a null `rank` outside the ranked cohort. Other former profiles are retained in source. A listing with a sourced event can have a stub pending review. Each shared event counts once. Use `third_party_only` where the impact on a linked vendor came through a supplier or former parent.
- Keep the first four IDs in the [comparison list](content/comparisons/rmm.yaml) as the opening view. Add each reviewed ID once. Use `npm run new -- response <vendor-id> --print` to start with the published incident IDs and references. Review the draft of `response.md` and keep case sources and questions specific to the vendor. For a worked example see [Veeam’s response review](content/vendors/veeam/response.md). A comparison does not require a reach estimate.
- Update an event’s `checked` when reviewing it. Update `incident_review.checked` only after reviewing the wider history. An empty reviewed list indicates a coverage gap. The build derives `updated` from dated records. The separate directory review year anchors approximate ages.
- Keep build outputs out of version control. The [Node entry point](scripts/build.mjs) generates the site. The dated research index in `docs/` is a snapshot. Keep ongoing corrections in `content/`.

### Reach and incident charts

The HTML directory and the company details share the fixed scale from `0` to `reach_scale_max` in [directory.yaml](content/directory.yaml). This setting must be a positive integer. Keep the actual estimate, qualifier, source and review date in the vendor YAML. Bars stop at the maximum with an overflow marker if a future estimate exceeds it. The build uses the underlying values to choose the featured vendors, even when filtering the page. The research rank and exact reach remain available to agents in JSON. `since` provides the Founded year. Explain any predecessor, project or incorporation date in `age_basis`.

[The chart renderer](templates/charts.mjs) builds an annual line from the same incident records as the index. Each event appears once by `date`. Use `date_basis` to distinguish event and notice dates. The build fills gaps with zero and shares the same scale across the severity and hosting filters and the option to hide misuse or impersonation. Use `kind: misuse` for an attacker abusing a legitimate tool or impersonating a trusted brand. Distinguish suspected targeting from demonstrated compromise in the title and scope. Identical series share a drawing. Selecting a non-zero year opens the matching records. A vendor with incidents in at least two years gets a compact chart from its first record through its last full review or later incident. A year with no records says nothing about actual exposure.

There is no separate chart dataset to edit. After a change, run `npm run check` and open **Incidents** in the portable guide. Check the annual count, select a hosting option and a severity level, then follow a year link into the records.

## Where the outputs come from

[The loader](scripts/catalogue.mjs) parses safe YAML, validates front matter, ranks vendors and joins incidents. [Page templates](templates/pages.mjs) and [exports](scripts/exports.mjs) read the same objects. [The router](worker/routes.mjs) and generated contents are bundled into the single Worker entry point `dist/server/index.js`. Keeping data in the generated bundle lets a request succeed without an external lookup. Watch bundle size and build time if all vendors gain long histories.

| Reader | Path |
| --- | --- |
| Directory, incident index and methodology | `/`, `/incidents/` and `/methodology/` |
| One vendor | `/vendors/<id>/`, `/vendors/<id>.md`, `/api/v1/vendors/<id>` |
| Structured exports | `/vendors.json`, `/profiles.json`, `/incidents.json`, `/incidents.csv`, `/vendors.csv` |
| Filtered vendors | `/api/v1/vendors?hosting=self-hosted` accepts `cloud`, `self-hosted` or `both` for the reviewed portfolio |
| Filtered events | `/api/v1/incidents?hosting=self-hosted&severity=critical` accepts `hosting`, `severity`, `status` and `vendor_id` |
| API discovery | `/llms.txt`, `/agent-guide.md`, `/schema.json`, `/openapi.json`, `/mcp` |

Either single-model filter includes records tagged `both`. The explicit `both` filter selects only records covering both. Each incident appears once in the CSV and API.

The portable guide and CSV stay in `preview/` for local use. The Worker serves its own exports. Agent links are relative to the site root unless `content/directory.yaml` specifies a public HTTPS origin. A local build or preview requires no Cloudflare credentials and makes no deployment.
