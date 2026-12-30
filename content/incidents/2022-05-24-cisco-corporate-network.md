---
date: 2022-05-24
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: not-applicable
hosting_note: This incident concerned internal corporate access, outside a client product deployment.
severity_reason: The intruder gained elevated access and obtained internal files. Cisco reported no impact on its products.
title: Cisco detects an intrusion in its corporate environment
affects:
  cisco: Cisco internal corporate IT and employee accounts
checked: 2026-12-30
sources:
  - label: Cisco corporate incident response, 2022
    url: https://sec.cloudapps.cisco.com/security/center/resources/corp_network_security_incident
  - label: Cisco Talos review, 10 Aug 2022
    url: https://blog.talosintelligence.com/recent-cyber-attack/
---

Cisco detected an intruder on 24 May and responded by removing access and resetting credentials. It later published its investigation and revisited the impact assessment after files appeared online.
