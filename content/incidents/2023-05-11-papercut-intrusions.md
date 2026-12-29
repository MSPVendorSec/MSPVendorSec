---
date: 2023-05-11
date_basis: notice
kind: misuse
status: confirmed
severity: high
severity_reason: Authorities confirmed that attackers ran remote management tools on already compromised systems.
hosting: not-applicable
hosting_note: The management software ran on compromised systems. The advisory links initial access to a separate product.
title: Attackers run remote management tools after PaperCut intrusions
affects:
  syncro: Syncro · remote management software on compromised systems
  connectwise: ScreenConnect · remote support software on compromised systems
  atera: Atera agent on systems affected by the PaperCut intrusion
checked: 2026-12-29
sources:
  - label: FBI and CISA joint advisory AA23-131A
    url: https://www.cisa.gov/sites/default/files/2023-05/aa23-131a_joint_csa_malicious_actors_exploit_cve-2023-27350_in_papercut_mf_and_ng.pdf#page=3
  - url: https://www.huntress.com/blog/critical-vulnerabilities-in-papercut-print-management-software
    label: Huntress investigation
---

The FBI and CISA documented Atera, ScreenConnect and Syncro running on systems after attacks on PaperCut installations. The advisory describes how intruders used these tools once they had access to affected systems.
