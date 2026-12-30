---
date: 2026-08-26
date_basis: event
kind: exploitation
status: confirmed
severity: high
severity_reason: Investigators found unauthorised execution on customers' print servers before the public warning.
hosting: self-hosted
hosting_note: The attacks involved NG and MF application servers running in customer environments.
title: Investigators find attacks on PaperCut servers before the August warning
affects:
  papercut: PaperCut NG and MF · CVE-2026-81578 and CVE-2026-82078
checked: 2026-12-29
sources:
  - label: PaperCut urgent bulletin, 27 August
    url: https://www.papercut.com/kb/Main/security-bulletin-27-aug-2026-urgent-security-advisory/
  - label: Huntress observations on 26 and 27 August
    url: https://www.huntress.com/blog/papercut-actively-exploited
  - label: PaperCut investigation timeline
    url: https://www.papercut.com/blog/news/behind-the-scenes-august-security-incident/
  - label: Canadian Centre for Cyber Security advisory AV26-858
    url: https://www.cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-858
---

Huntress observed exploitation in two customer environments on 26 and 27 August. PaperCut received reports from the education sector and issued an emergency warning on 27 August. Its subsequent updates described unexpected remote access software on some servers. The initial Huntress cases showed limited activity, so the impact varied by site.
