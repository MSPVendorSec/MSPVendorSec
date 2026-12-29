---
date: 2023-10
date_basis: event
kind: misuse
status: reported
severity: high
hosting: not-applicable
hosting_note: The report concerns unauthorised software installations inside a victim network.
severity_reason: The intruder used remote access on several systems and ultimately deployed ransomware across the Windows domain.
title: Attackers use ScreenConnect before ALPHV ransomware deployment
affects:
  connectwise: ScreenConnect clients on multiple victim systems
checked: 2026-12-29
sources:
  - label: The DFIR Report incident timeline
    url: https://thedfirreport.com/2024/06/10/icedid-brings-screenconnect-and-csharp-streamer-to-alphv-ransomware-deployment/
---

The DFIR Report traced an October intrusion from a malicious email to the installation of ScreenConnect on several machines. The attacker used it for remote control during the intrusion. Eight days after initial access the attacker deployed ALPHV ransomware.
