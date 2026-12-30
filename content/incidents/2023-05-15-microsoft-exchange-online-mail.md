---
date: 2023-05-15
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Microsoft ran the affected identity and mail services.
severity_reason: An attacker accessed email at multiple organisations, including government accounts.
title: Unauthorised access to Microsoft-hosted mail prompts an independent review
affects:
  microsoft: Exchange Online and Outlook.com customer mail
checked: 2026-12-30
sources:
  - label: Microsoft Security Response Center, 11 Jul 2023
    url: https://www.microsoft.com/en-us/msrc/blog/2023/07/microsoft-mitigates-china-based-threat-actor-storm-0558-targeting-of-customer-email/
  - label: Microsoft investigation, 14 Jul 2023
    url: https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/
  - label: Cyber Safety Review Board report on the 2023 intrusion
    url: https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf
---

Microsoft traced access to May after receiving a customer report in June. It blocked use of a compromised signing key and reported containment in July. The Cyber Safety Review Board subsequently examined both the incident and the availability of investigation records.
