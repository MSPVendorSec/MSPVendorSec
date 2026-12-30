---
date: 2026-12-27
date_basis: event
kind: misuse
status: reported
severity: high
hosting: cloud
hosting_note: The activity involved customer cloud tenants and delegated access through Microsoft Entra.
severity_reason: Huntress observed successful token requests across many customer tenants. It did not establish that data in every tenant was read.
title: Huntress reports misuse of Synnex Australia delegated access
affects:
  synnex-australia: Microsoft 365 delegated administrator relationships with Synnex Australia
checked: 2026-12-30
sources:
  - label: Huntress investigation of delegated access on 27 December
    url: https://support.huntress.io/hc/en-us/articles/59012511408787-2026-December-Synnex-Vulnerability
---

Huntress attributed successful token requests in at least 426 monitored tenants to a Synnex Australia technician identity. It separately reported failed attempts. The results describe activity seen by Huntress, with no public confirmation from the distributor in the sources reviewed. The finding concerns the Australian distributor alone.
