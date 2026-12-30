---
date: 2023-05-11
date_basis: notice
kind: exploitation
status: confirmed
severity: high
severity_reason: The FBI confirmed access to education networks and reported data theft and encryption in some cases.
hosting: self-hosted
hosting_note: Attackers exploited exposed PaperCut servers. The named remote tools ran on victim systems.
title: Attackers run remote management tools after PaperCut intrusions
affects:
  papercut: PaperCut NG and MF · internet-facing servers in the education sector
  syncro: Syncro · remote management software on compromised systems
  connectwise: ScreenConnect · remote support software on compromised systems
  atera: Atera agent on systems affected by the PaperCut intrusion
misuse_only: [syncro, connectwise, atera]
checked: 2026-12-29
sources:
  - label: FBI and CISA joint advisory AA23-131A
    url: https://www.cisa.gov/sites/default/files/2023-05/aa23-131a_joint_csa_malicious_actors_exploit_cve-2023-27350_in_papercut_mf_and_ng.pdf#page=3
  - label: FBI account of the attacks on education networks
    url: https://www.ic3.gov/CSA/2023/230512.pdf#page=2
  - url: https://www.huntress.com/blog/critical-vulnerabilities-in-papercut-print-management-software
    label: Huntress investigation
---

The FBI linked intrusions at education organisations in early May to the Bl00dy ransomware group. Attackers gained access through exposed PaperCut servers affected by CVE-2023-27350. In some cases they stole data and encrypted systems.

The joint advisory also documents attackers running Atera, ScreenConnect and Syncro on compromised systems. It does not establish a compromise of those vendors or that every victim had all three tools.
