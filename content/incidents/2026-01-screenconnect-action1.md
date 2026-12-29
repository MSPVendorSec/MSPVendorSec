---
date: 2026-01
date_basis: event
kind: misuse
status: reported
severity: high
hosting: not-applicable
hosting_note: The deployments were on victim devices. The report identifies no confirmed compromise of the software publishers.
severity_reason: Investigators observed unauthorised deployment to controlled endpoints, giving the actor another route for remote access.
title: Unauthorised remote clients deployed through device management software
affects:
  connectwise: ScreenConnect installed through Action1
checked: 2026-12-29
sources:
  - label: Huntress investigation of chained remote management tools
    url: https://www.huntress.com/blog/daisy-chaining-rogue-rmm-tools
---

Huntress reviewed incidents in December 2025 and January 2026 involving multiple management tools. In January it saw an actor using Action1 to install ScreenConnect clients. The investigation describes the use of legitimate management features after access was obtained.
