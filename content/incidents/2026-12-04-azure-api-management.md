---
date: 2026-12-04
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: cloud
hosting_note: Microsoft identifies specific classic tiers of the Azure-hosted API Management service.
severity_reason: The vulnerability permitted administrative operations on affected instances, including access to functions that manage secrets.
title: Microsoft advises secret rotation after Azure API Management exploitation
affects:
  microsoft: Azure API Management Classic · CVE-2026-139934
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-139934
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-139934
  - label: Microsoft security update
    url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934
---

Microsoft advised affected customers to review Azure Service Health notifications and address credentials that might have been exposed. CISA confirmed exploitation. The notices distinguish work on the platform from the checks customers need to make on connected systems.
