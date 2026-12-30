---
date: 2026-12-07
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The issue concerns Exchange Server webmail. The cited record does not identify the hosted Exchange Online service as affected.
severity_reason: Known exploitation put authenticated mailbox access at risk. The available listing does not quantify messages accessed.
title: Exchange Server webmail sessions targeted in attacks
affects:
  microsoft: Exchange Server and Outlook on the web · CVE-2026-145693
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-145693
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145693
  - label: Microsoft security update
    url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
  - label: Exchange Team guidance
    url: https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588
---

Microsoft issued mitigation guidance for Exchange Server administrators and CISA recorded active exploitation. This issue affects the browser-based Outlook experience on Exchange Server. It is separate from the November Outlook client finding.
