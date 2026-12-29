---
date: 2025-01
date_basis: event
kind: misuse
status: reported
severity: critical
hosting: cloud
hosting_note: The compromised administrator account was on ScreenConnect Cloud.
severity_reason: Ransomware operators obtained privileged MSP access and used it to attack multiple customer environments, including resetting user credentials.
title: A compromised MSP administrator account leads to Qilin attacks
affects:
  connectwise: ScreenConnect Cloud · MSP administrator account
checked: 2026-12-29
sources:
  - label: Sophos MDR investigation of the Qilin campaign
    url: https://www.sophos.com/en-gb/blog/sophos-mdr-tracks-ongoing-campaign-by-qilin-affiliates-targeting-screenconnect
  - label: ConnectWise warning about login impersonation, 30 January 2025
    url: https://www.connectwise.com/company/trust/advisories/archive
---

Sophos traced attacks on an MSP’s customers to a phishing message sent to an administrator in late January. The attackers signed in to the legitimate service, deployed remote access tools across customer environments and launched Qilin ransomware attacks. The investigation traced access to the stolen account. ConnectWise issued a general warning about similar messages on 30 January. It did not attribute them to this group.
