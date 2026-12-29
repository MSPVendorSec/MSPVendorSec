---
date: 2026-02-05
date_basis: event
kind: misuse
status: reported
severity: medium
severity_reason: The messages distributed an installer for remote access software. Proofpoint did
  not report how many recipients ran it or suffered loss.
hosting: not-applicable
hosting_note: The attempted installation targeted recipients’ computers. The notice concerned misuse
  of a legitimate agent.
title: Fake tax transcript messages direct recipients to an N-able installer
affects:
  n-able: N-able RMM agent presented as a document viewer
checked: 2026-12-29
sources:
  - label: Proofpoint report on tax impersonation campaigns
    url: https://www.proofpoint.com/us/blog/threat-insight/security-brief-tax-scams-aim-steal-funds-taxpayers
---

Proofpoint observed messages impersonating the US tax authority on 5 February. The supposed document viewer would install N-able RMM if the recipient ran it. This entry covers the identified campaign only.
