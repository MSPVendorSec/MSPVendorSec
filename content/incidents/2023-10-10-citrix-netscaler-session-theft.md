---
date: 2023-10-10
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The notice concerned customer-managed NetScaler ADC and Gateway appliances in affected configurations.
severity_reason: Responders observed unauthorised use of authenticated sessions, including access after the
  affected system was patched.
title: Attackers reuse stolen NetScaler sessions
affects:
  citrix: NetScaler ADC and Gateway · CVE-2023-4966 (Citrix Bleed)
checked: 2026-12-30
sources:
  - label: NetScaler bulletin CTX579459, 10 Oct 2023 and revisions
    url: https://support.citrix.com/external/article/CTX579459
  - label: Mandiant response guidance, 17 Oct 2023
    url: https://cloud.google.com/blog/topics/threat-intelligence/remediation-netscaler-adc-gateway-cve-2023-4966/
  - label: NetScaler investigation recommendations, Nov 2023
    url: https://www.netscaler.com/blogs/2023-11/netscaler-investigation-recommendations-for-cve-2023-4966
  - label: Mandiant investigation, 31 Oct 2023
    url: https://cloud.google.com/blog/topics/threat-intelligence/session-hijacking-citrix-cve-2023-4966
---

Citrix issued an update in October. Mandiant traced the activity to late August and saw session data taken before patching used afterward. NetScaler advised customers to remove existing sessions once the upgrade was complete.
