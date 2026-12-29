---
date: 2026-12-25
date_basis: notice
kind: vendor
status: investigating
severity: high
severity_reason: Kaseya reported use of delegated access. Affected integrations could reach sensitive partner records, although the full scope is still under review.
hosting: cloud
hosting_note: MSPbots reported an incident in its hosted service. The notices concern access it held to connected products, regardless of how partners hosted them.
title: MSPbots breach prompts partners to revoke integrations
affects:
  mspbots: MSPbots · reporting platform and existing or former integrations
  hudu: Hudu · API keys previously granted to MSPbots
  kaseya: Kaseya · MSPbots connections to products including IT Glue
  cloudradial: CloudRadial deleted keys it identified as connected to MSPbots
  superops: SuperOps asked MSPbots integration users to rotate API keys
integration_only:
  - hudu
  - kaseya
  - cloudradial
  - superops
checked: 2026-12-29
sources:
  - label: Guardz analysis of activity in one customer tenant
    url: https://guardz.com/blog/mspbots-breach-microsoft-365/
  - label: Hudu notice, 25 December
    url: https://community.hudu.com/discussions/post/mspbots-security-incident-what-hudu-customers-should-do-now-OoE3U75jzVbArEg
  - label: IT Glue advisory, 26 December, archived by IsDown
    url: https://isdown.app/status/it-glue/incidents/717441-security-advisory-mspbots-breach-and-what-to-do-now
  - label: MSPbots infrastructure
    url: https://mspbots.ai/data-security
  - url: https://www.mspbots.ai/status
    label: MSPbots incident update
  - url: https://mspbrief.com/news/2026-12-25-1454-cloudradial-deletes-mspbots-api-keys-after-mspbots-security
    label: MSP Brief on CloudRadial’s response
  - url: https://status.cloudradial.com/incident/1166576
    label: CloudRadial response
  - label: SuperOps company feed, MSPbots security advisory
    url: https://ai.linkedin.com/company/superops-ai/
---

MSPbots isolated systems and asked current and former users to revoke access. Kaseya reported use of access granted to MSPbots. Hudu issued revocation guidance and CloudRadial deleted keys. On 28 December UTC, MSPbots said the service remained offline and investigators were still verifying containment. Integration notices alone do not establish breaches of the connected products.
