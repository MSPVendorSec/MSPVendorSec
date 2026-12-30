---
date: 2023-05-30
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The investigation concerned deployed gateway appliances.
severity_reason: Attackers retained access to customer gateways and affected devices needed replacement.
title: Barracuda calls for replacement of compromised mail gateways
affects:
  barracuda: Email Security Gateway appliances affected by CVE-2023-2868
checked: 2026-12-30
sources:
  - label: Barracuda ESG investigation, 30 May 2023 and subsequent updates
    url: https://trust.barracuda.com/security/esg-vulnerability
---

After detecting unusual traffic in May, Barracuda and Mandiant traced unauthorised activity back to October 2022. Barracuda first distributed a security update and containment measures. Its June guidance required affected customers to replace compromised appliances even if patched.
