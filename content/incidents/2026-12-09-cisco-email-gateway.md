---
date: 2026-12-09
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The advisory identifies AsyncOS on deployed Secure Email Gateway instances.
severity_reason: A confirmed exploitation issue placed privileged control of email filtering infrastructure at risk. The listing does not establish access to all messages.
title: Cisco email gateway processing flaw exploited
affects:
  cisco: AsyncOS for Secure Email Gateway · CVE-2026-131530
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-131530
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-131530
  - label: Product security advisory
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW
---

CISA identified exploitation of an issue in how the gateway processes incoming messages. The notice applies to affected software and configurations. The public listing gives no organisation-level incident timeline.
