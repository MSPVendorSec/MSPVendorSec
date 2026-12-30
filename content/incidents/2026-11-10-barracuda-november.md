---
date: 2026-11-10
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: These advisories concern appliances and virtual appliances administered by customers or providers.
severity_reason: Attackers exploited defects affecting appliance administration and command execution. The scope varies across products.
title: Barracuda appliance attacks precede the December gateway incident
affects:
  barracuda: Email Security Gateway and affected Barracuda appliance software · CVE-2026-111560 and CVE-2026-116606
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-111560
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-111560
  - label: CISA exploitation record for CVE-2026-116606
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-116606
  - label: Product security advisory
    url: https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection
---

Barracuda covered the two issues in one advisory. The gateway is affected by both, while the command execution issue also applies to other models. CISA listed exploitation of both issues on the same day. This record groups them without assuming every device was exposed to both.
