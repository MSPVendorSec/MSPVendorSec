---
date: 2019-06
date_basis: event
kind: misuse
status: reported
severity: critical
severity_reason: Ransomware reached customers of at least three MSPs through shared management
  access. The tools involved varied by provider.
hosting: unknown
hosting_note: Reports link the campaign to VSA at a subset of providers. They do not establish the
  server hosting arrangements for those providers.
title: Ransomware delivered through service provider tools
affects:
  kaseya: VSA at a subset of the affected managed service providers
checked: 2026-12-29
sources:
  - label: Dark Reading, updated 21 June 2019
    url: https://www.darkreading.com/cyberattacks-data-breaches/customers-of-3-msps-hit-in-ransomware-attacks
  - label: BleepingComputer reporting on the distinct deployments
    url: https://www.bleepingcomputer.com/news/security/sodinokibi-ransomware-spreads-wide-via-hacked-msps-sites-and-spam/
  - label: The Record retrospective
    url: https://therecord.media/revil-ransomware-executes-supply-chain-attack-via-malicious-kaseya-update
---

Dark Reading reported that customers of **at least three MSPs** suffered ransomware attacks. Investigators identified Kaseya VSA at one provider and Webroot software in other affected environments. The reports concern misuse of provider access. They do not establish a breach of Kaseya’s own infrastructure.
