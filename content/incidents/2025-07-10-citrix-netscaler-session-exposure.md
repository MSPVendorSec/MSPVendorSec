---
date: 2025-07-10
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The vendor directed customers operating affected NetScaler installations to install updates
  across their appliances.
severity_reason: The exploited issue put session information at risk on affected remote access infrastructure.
  A particular session theft still requires local evidence.
title: Exploitation confirmed for a second NetScaler disclosure issue
affects:
  citrix: NetScaler ADC and Gateway · CVE-2025-5777
checked: 2026-12-30
sources:
  - label: NetScaler security update, 26 Jun and 11 Jul 2025
    url: https://www.netscaler.com/blogs/2025-06/netscaler-critical-security-updates-for-cve-2025-6543-and-cve-2025-5777
  - label: NetScaler bulletin CTX693420, Jun 2025
    url: https://support.citrix.com/external/article/693420
  - label: NetScaler guidance on reviewing logs, Jul 2025
    url: https://www.netscaler.com/blogs/2025-07/evaluating-netscaler-logs-for-indicators-of-attempted-exploitation-of-cve-2025-5777
  - label: CISA exploitation record for CVE-2025-5777
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-5777
---

The June bulletin described an issue affecting certain gateway and authentication configurations. CISA recorded exploitation on 10 July. The vendor revised its public guidance the following day and published advice on investigating suspicious activity. This issue is distinct from the 2023 incident.
