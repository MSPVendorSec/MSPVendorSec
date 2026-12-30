---
date: 2023-04-13
date_basis: event
kind: exploitation
status: confirmed
severity: high
severity_reason: Attackers compromised print management servers and stole files from affected networks.
hosting: self-hosted
hosting_note: Attackers exploited unpatched NG and MF application servers operated by customers or their providers.
title: Microsoft links PaperCut intrusions and file theft to Lace Tempest
affects:
  papercut: PaperCut NG and MF · attacks involving CVE-2023-27350 and CVE-2023-27351
checked: 2026-12-29
sources:
  - label: PaperCut review of the April attacks
    url: https://www.papercut.com/blog/news/security-post-incident-report-april-2023/
  - label: SecurityWeek on Microsoft's timeline and file theft findings
    url: https://www.securityweek.com/microsoft-cl0p-ransomware-exploited-papercut-vulnerabilities-since-april-13/
  - label: BleepingComputer on Clop and LockBit
    url: https://www.bleepingcomputer.com/news/security/microsoft-clop-and-lockbit-ransomware-behind-papercut-server-hacks/
  - label: Joint advisory on LockBit activity
    url: https://www.cisa.gov/sites/default/files/2023-06/aa23-165a_understanding_TA_LockBit.pdf#page=14
---

Microsoft traced exploitation by Lace Tempest, a Clop ransomware affiliate, back to 13 April. Investigators observed intruders moving beyond the print server and taking files. PaperCut had released fixes in March.

Microsoft also reported LockBit ransomware in some PaperCut intrusions. The public account does not establish which victims overlapped or when those intrusions started. This record groups the April ransomware reporting without attributing LockBit to Lace Tempest.
