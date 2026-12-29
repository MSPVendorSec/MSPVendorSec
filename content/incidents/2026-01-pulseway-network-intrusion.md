---
date: 2026-01
date_basis: event
kind: misuse
status: reported
severity: high
hosting: not-applicable
hosting_note: The tools were installed inside the victim network after it was breached. The report did not identify a compromise of a Pulseway service.
severity_reason: The intruder reached the organisation’s internal network, established privileged access and used remote tools for persistence.
title: Intruder installs remote management tools after a network breach
affects:
  kaseya: Pulseway · one of two tools installed after initial access
checked: 2026-12-29
sources:
  - label: SentinelOne investigation, incident two
    url: https://www.sentinelone.com/blog/fortigate-edge-intrusions/
  - label: Pulseway and Kaseya corporate announcement
    url: https://www.kaseya.com/press-release/kaseya-and-pulseway-unite-to-drive-innovation-for-it-professionals/
---

SentinelOne documented a late January case in which an intruder gained access through a network appliance. The actor installed Pulseway and another remote management tool to retain access. Pulseway was used after the initial intrusion.
