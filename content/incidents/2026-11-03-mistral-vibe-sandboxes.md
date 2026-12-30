---
date: 2026-11-03
date_basis: event
kind: vendor
status: reported
severity: medium
hosting: cloud
hosting_note: The reports describe temporary cloud workspaces created for Vibe tasks.
severity_reason: The workspaces could have held sensitive code or secrets. Published accounts do not establish exactly which files were copied.
title: Mistral reports intrusion into a subset of Vibe workspaces
affects:
  mistral-ai: Vibe sandboxes created on 3 and 4 November
checked: 2026-12-30
sources:
  - label: SecurityWeek reporting on the Vibe notice
    url: https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/
  - label: The Hacker News on dates and data uncertainty
    url: https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html
---

According to public reporting on customer notifications, access was limited to certain active workspaces created on 3 and 4 November. Mistral reportedly ended the sessions and recommended replacing secrets present there. The affected window is narrower than the set of all Vibe users.
