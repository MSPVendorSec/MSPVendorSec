# Contribute public vendor research

A link to a corrected notice or a dated recovery update is enough to help. Start with [How to research a vendor](https://www.mspvendorsec.com/research/) and its [plain-text instructions](content/research.md). You can copy a vendor-specific prompt there. Review any AI draft against the original sources.

## Share a finding

1. Search the [directory](https://www.mspvendorsec.com/#directory) and [incident index](https://www.mspvendorsec.com/incidents/) for the vendor, aliases and product. Follow existing references and check later updates.
2. Open each source without signing in. A public Zendesk help-centre article can support a correction. Private tickets, screenshots, support correspondence, customer details, attachments, personal contact information, signed URLs and secrets must stay out of every issue and commit.
3. [Submit public research](https://github.com/MSPVendorSec/MSPVendorSec/issues/new?template=vendor-research.yml) with the stable ID if known, the change, dates, scope and direct links. Distinguish vendor access, affected installations, tool misuse and service dependencies. Include the limits of the evidence.

GitHub submissions are immediately public. If the evidence is restricted, leave it out. Report an undisclosed vulnerability through the affected vendor’s private security reporting process. No GitHub issue is required before proposing a patch.

## Propose a patch

Fork the repository and use a branch. Read [AGENTS.md](AGENTS.md), the [record definitions](contracts/records.yaml) and the [methodology](content/methodology.md). Install with Node 22 or later and `npm ci --ignore-scripts`.

- For a vendor, edit `content/vendors/<id>/vendor.yaml`. Verify the identity and check the archive before adding names. See [the Citrix entry](content/vendors/citrix/vendor.yaml). A sourced event automatically creates an incident history for a listed vendor without changing its rank.
- For an incident, search `content/incidents/` before adding a file. Keep an ID stable on follow-up. Run `npm run new -- incident dicker-data 2026-12-19 example --print` to inspect an example draft without writing a file. Supply all affected IDs once and their precise roles. See the [Pipedream and Viktor example](content/incidents/2026-12-02-pipedream-workspaces.md).
- To expand a stub, add a sourced `profile.md` with `selection: incident` and at least one linked incident. A review of incident handling belongs in `response.md` next to the profile. Reference existing incident IDs and add the vendor once to the [comparison list](content/comparisons/rmm.yaml). Include separate evidence for recovery and ongoing gaps. A precaution alone stays out of the incident count.
- The [source review](content/coverage/msp-incidents.yaml) is a dated snapshot of public links and review decisions. New independently sourced events do not require changing the snapshot. For a correction to a match, update the affected row and explain the evidence.

Run `npm run check` and inspect affected HTML, Markdown and API output with `npm run preview`. Review `git diff --cached` and the list of files in the branch. Keep generated outputs and source captures out of Git. Open a pull request against `main` with the public evidence, changes and tests. Maintainers review the patch before merging. Cloudflare builds the public site from `main`.
