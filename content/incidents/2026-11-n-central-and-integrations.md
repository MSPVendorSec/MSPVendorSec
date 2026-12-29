---
date: 2026-11
date_basis: event
kind: exploitation
status: reported
severity: high
severity_reason: Investigators reported that attackers ran unauthorised workloads on management servers.
hosting: unknown
hosting_note: N-able took action across both deployment types. The reports do not identify who
  hosted each server used for mining.
title: N-central exploitation and a pause in linked services
affects:
  n-able: N-central · reported server compromises
  kaseya: Autotask and IT Glue · integration pause, plus guidance for BMS
integration_only: [kaseya]
checked: 2026-12-29
sources:
  - label: N-able investigation, 13 November 2026
    url: https://www.n-able.com/blog/new-security-update-on-n-central
  - label: The Hacker News investigation
    url: https://thehackernews.com/2026/11/hackers-exploit-n-central-flaws-to.html
  - label: Kaseya status updates archived by IsDown
    url: https://isdown.app/status/kaseya/incidents/683988-autotask-precautionary-suspension-of-n-able-integrations
---

N-able applied temporary protections in November. Researchers reported that attackers had used N-central servers for cryptocurrency mining. Kaseya temporarily disabled linked Autotask and IT Glue API users and recommended that BMS customers pause their integration. The Kaseya action was precautionary. Its notice reported no evidence of unauthorised access to its own systems.
