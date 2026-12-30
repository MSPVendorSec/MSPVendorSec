---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: medium
hosting: self-hosted
hosting_note: The component runs within Windows installations managed by customers and providers.
severity_reason: The exploitation record concerns disclosure of potentially sensitive memory. It gives no count of copied records or compromised servers.
title: Exploited HTTP.sys issue exposes server memory
affects:
  microsoft: Windows HTTP.sys · CVE-2026-145705
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-145705
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145705
  - label: Microsoft security update
    url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145705
  - label: Microsoft response to IIS and .NET exploitation
    url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
---

This Windows issue concerns information disclosure. It is tracked separately from the contemporaneous IIS and .NET execution flaws. CISA lists all three issues but does not identify a common set of victims.
