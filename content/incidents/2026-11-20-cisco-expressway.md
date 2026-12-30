---
date: 2026-11-20
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The affected product is deployed in an Expressway cluster managed by an organisation or its provider.
severity_reason: The exploited issue could give an intruder privileged control of a communications system. No fleet-wide impact is established.
title: Exploitation confirmed in clustered Cisco Expressway systems
affects:
  cisco: Expressway Series clustered systems · CVE-2026-76466
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-76466
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-76466
  - label: Product security advisory
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-vcs-static-cred-hr7EWZ8t
---

Cisco’s security guidance identifies clustering as a condition of the issue. CISA added the vulnerability to the exploited catalog on 20 November. The catalog does not indicate that every installation or every call was affected.
