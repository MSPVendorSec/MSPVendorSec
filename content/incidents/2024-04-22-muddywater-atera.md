---
date: 2024-04-22
date_basis: notice
kind: misuse
status: confirmed
severity: high
hosting: not-applicable
hosting_note: The affected systems ran the agent under someone else’s control. The report does not identify a compromise of Atera’s hosting platform.
severity_reason: The campaign used attacker-controlled remote agents to obtain access to targeted computers.
title: MuddyWater distributes Atera agents in a phishing campaign
affects:
  atera: Atera remote management agent
checked: 2026-12-29
sources:
  - label: HarfangLab campaign review
    url: https://harfanglab.io/insidethelab/muddywater-rmm-campaign/
  - label: Kaspersky industrial security review
    url: https://ics-cert.kaspersky.com/publications/reports/2024/10/03/apt-and-financial-attacks-on-industrial-organizations-in-q2-2024/
---

HarfangLab traced an espionage campaign using Atera installers to reach targeted organisations. Investigators described activity dating back to late 2023. This entry covers the wider campaign.
