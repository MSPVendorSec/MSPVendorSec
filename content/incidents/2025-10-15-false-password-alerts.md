---
date: 2025-10-15
date_basis: notice
kind: misuse
status: reported
severity: high
severity_reason: The campaign gave an unauthorised operator control of recipients’ computers.
hosting: not-applicable
hosting_note: The activity took place on victims’ computers. The report concerns remote access tools
  installed there.
title: Fake password manager alerts lead to remote access
affects:
  syncro: Syncro · agent registered by a malicious operator
  connectwise: ScreenConnect · remote support sessions on victim devices
checked: 2026-12-29
sources:
  - label: BleepingComputer reporting and vendor response
    url: https://www.bleepingcomputer.com/news/security/fake-lastpass-bitwarden-breach-alerts-lead-to-pc-hijacks/
---

Researchers found that misleading password manager warnings led people to install remote management software. The campaign used both Syncro and ScreenConnect. Syncro told the publication that someone posing as an MSP created the account and that the platform itself remained secure.
