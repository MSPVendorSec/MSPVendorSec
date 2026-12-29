---
date: 2026-11-03
date_basis: event
kind: misuse
status: reported
severity: low
severity_reason: Researchers found unauthorised session registrations across many servers. They saw
  no associated code execution or account compromise.
hosting: self-hosted
hosting_note: Huntress reviewed self-hosted ScreenConnect servers and identified the sessions in the
  management console.
title: Unrecognised sessions appear under cryptocurrency exchange names
affects:
  connectwise: Self-hosted ScreenConnect · unauthorised session enrolment
checked: 2026-12-29
sources:
  - label: Huntress review of the unauthorised sessions
    url: https://www.huntress.com/blog/fake-crypto-exchange-sessions-screenconnect
---

Huntress traced the first registrations to 3 November. Imitation devices appeared in consoles at multiple organisations. The researchers found no evidence of execution through those entries and distinguished them from the SCKit campaign and a separate attack on technicians.
