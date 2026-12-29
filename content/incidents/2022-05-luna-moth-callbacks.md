---
date: 2022-05
date_basis: event
kind: misuse
status: reported
severity: high
severity_reason: The attackers obtained remote access and stole data for extortion.
hosting: not-applicable
hosting_note: The report describes software installed on victims’ computers during an extortion campaign.
title: Luna Moth callers use remote support software in extortion campaign
affects:
  syncro: Syncro · remote support installation on victims’ computers
  atera: Atera · remote management in early cases
checked: 2026-12-29
sources:
  - label: Unit 42 investigation
    url: https://unit42.paloaltonetworks.com/luna-moth-callback-phishing/
---

Unit 42 investigated an extortion campaign that ran from May to October 2022. People who called about false invoices gave attackers remote access to their computers. Investigators saw Atera in early cases and Syncro used for continued access while attackers collected files.
