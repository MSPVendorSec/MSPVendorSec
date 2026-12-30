---
date: 2023-04-22
date_basis: event
kind: exploitation
status: reported
severity: high
severity_reason: Researchers observed attackers using compromised application servers to download
  software for cryptocurrency mining. They did not quantify any resulting resource loss.
hosting: self-hosted
hosting_note: Darktrace observed downloads on internet-facing PaperCut servers on customer networks.
title: Attackers use exposed PaperCut servers to deliver mining software
affects:
  papercut: PaperCut NG and MF · print servers targeted for cryptocurrency mining
checked: 2026-12-29
sources:
  - label: Darktrace investigation of the 22 April activity
    url: https://www.darktrace.com/blog/cutting-through-the-noise-an-analysis-of-post-exploitation-activity-on-papercut-servers
  - label: Huntress observations and 22 April update
    url: https://www.huntress.com/blog/critical-vulnerabilities-in-papercut-print-management-software
---

Darktrace identified compromised PaperCut servers downloading mining software on 22 April. Huntress separately observed attempts to install a Monero miner. The evidence establishes server exploitation and attempted mining. It does not show how long any miner ran.
