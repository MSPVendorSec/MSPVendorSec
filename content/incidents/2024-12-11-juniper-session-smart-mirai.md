---
date: 2024-12-11
date_basis: event
kind: exploitation
status: reported
severity: high
hosting: self-hosted
hosting_note: The reported routers were running in customer networks.
severity_reason: Compromised network devices could generate attack traffic and needed rebuilding.
title: Juniper warns of botnet infections on Session Smart routers
affects:
  juniper-networks: Session Smart routers that retained default credentials
checked: 2026-12-30
sources:
  - label: BleepingComputer on Juniper’s warning, Dec 2024
    url: https://www.bleepingcomputer.com/news/security/juniper-warns-of-mirai-botnet-scanning-for-session-smart-routers/
  - label: The Record on affected routers, Dec 2024
    url: https://therecord.media/routers-with-default-passwords-mirai-malware-juniper
---

According to reporting on Juniper’s advisory, customers observed abnormal behaviour on 11 December. The vendor linked the campaign to unchanged default credentials and advised reimaging infected devices. This event is separate from later software vulnerabilities.
