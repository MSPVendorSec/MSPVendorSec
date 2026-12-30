---
date: 2026-12-10
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The issue affects IIS running on Windows servers under customer or provider administration.
severity_reason: The exploited vulnerability affects execution on a web server, with no established count of impacted tenants.
title: CISA confirms exploitation of a separate IIS execution flaw
affects:
  microsoft: Internet Information Services on Windows · CVE-2026-105519
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-105519
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-105519
  - label: Microsoft security update
    url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - label: Microsoft response to IIS and .NET exploitation
    url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
---

Microsoft issued an out-of-band fix for IIS in December. The flaw has a different identifier and affected component from the .NET issue disclosed earlier that week. The two records represent exploitation findings, not a count of independent victims.
