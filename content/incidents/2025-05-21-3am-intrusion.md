---
date: 2025-05-21
date_basis: notice
kind: misuse
status: reported
severity: high
severity_reason: The intrusion involved unauthorised server access and data theft. The rating covers
  the whole event, including activity outside Syncro.
hosting: not-applicable
hosting_note: The agent was installed on a victim’s server during a wider intrusion. That server did
  not host the Syncro platform.
title: Investigators find Syncro during a 3AM intrusion
affects:
  syncro: Syncro Live Agent · installed on one server during the intrusion
checked: 2026-12-29
sources:
  - label: Sophos incident response findings
    url: https://www.sophos.com/en-us/blog/a-familiar-playbook-with-a-twist-3am-ransomware-actors-dropped-virtual-machine-with-vishing-and-quick-assist
  - label: Dated research summary
    url: https://www.hendryadrian.com/a-familiar-playbook-with-a-twist-3am-ransomware-actors-dropped-virtual-machine-with-vishing-and-quick-assist/
---

Sophos investigated an intrusion in the first quarter of 2025 that involved data theft. The attackers installed Syncro Live Agent on a server. Investigators found evidence suggesting the attackers never used that agent. The report does not attribute the theft to Syncro.
