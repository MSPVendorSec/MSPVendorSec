---
date: 2026-10
date_basis: event
kind: vendor
status: confirmed
severity: medium
hosting: cloud
hosting_note: The activity involved a hosted integration between Atera and Microsoft 365.
severity_reason: A valid application credential was used in attempts to obtain access. Atera notified one potentially affected customer and did not confirm data loss.
title: Atera blocks misuse of a Microsoft 365 integration credential
affects:
  atera: Microsoft 365 integration credential
checked: 2026-12-29
sources:
  - label: Atera security update
    url: https://community.atera.com/discussion/1199/security-update-attempted-attack-thwarted-your-account-is-secure
  - label: Obsidian Security investigation
    url: https://www.obsidiansecurity.com/incident-watch/wider-saas-supply-chain-targeting-beyond-connectwise
---

Atera said it stopped an attempt to misuse an integration credential and notified one customer as a precaution. Obsidian observed attempts involving Atera alongside the broader October campaign. The vendor reported no interruption to service.
