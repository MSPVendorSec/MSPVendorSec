---
date: 2023-05-05
date_basis: notice
kind: exploitation
status: reported
severity: high
severity_reason: Microsoft observed groups exploiting the print management application to gain network access.
hosting: self-hosted
hosting_note: The reports describe unpatched NG and MF servers in customer environments.
title: Microsoft reports Mint Sandstorm and Mango Sandstorm exploiting PaperCut
affects:
  papercut: PaperCut NG and MF · exploitation of CVE-2023-27350
checked: 2026-12-29
sources:
  - label: PaperCut timeline linking Microsoft's 5 May report
    url: https://www.papercut.com/blog/news/security-post-incident-report-april-2023/
  - label: SecurityWeek on the two groups
    url: https://www.securityweek.com/microsoft-iranian-apts-exploiting-recent-papercut-vulnerability/
  - label: BleepingComputer coverage
    url: https://www.bleepingcomputer.com/news/security/microsoft-iranian-hacking-groups-join-papercut-attack-spree/
---

Microsoft reported two more groups exploiting unpatched PaperCut servers. It described widespread opportunistic targeting by Mint Sandstorm and more limited activity by Mango Sandstorm. The report did not establish a victim total or how much information the groups obtained.
