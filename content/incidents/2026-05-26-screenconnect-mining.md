---
date: 2026-05-26
date_basis: notice
kind: misuse
status: reported
severity: high
severity_reason: The campaign gave intruders persistent remote access and diverted computing
  resources for cryptocurrency mining.
hosting: not-applicable
hosting_note: The reported targets were people downloading PC utilities. The affected resources were
  on their machines.
title: Imitation utility downloads lead to remote access and unauthorised mining
affects:
  connectwise: ScreenConnect client bundled with counterfeit utilities
checked: 2026-12-29
sources:
  - label: Microsoft Threat Intelligence, 26 May 2026
    url: https://www.microsoft.com/en-us/security/blog/2026/05/26/poisoned-search-results-gpu-mining-cryptojacking-campaign-abusing-screenconnect-microsoft-net-utilities/
---

Microsoft traced a campaign that directed users to counterfeit utility downloads and installed ScreenConnect. Attackers used the access to operate cryptocurrency miners on victims’ computers. Microsoft linked the campaign to sites active from March.
