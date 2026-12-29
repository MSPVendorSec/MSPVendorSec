---
date: 2026-10-28
date_basis: notice
kind: misuse
status: reported
severity: high
severity_reason: Analysts saw repeated unauthorised remote access installations on a device after
  its owner had been tricked into enrolling it for management.
hosting: not-applicable
hosting_note: The affected components were device management and remote access agents on end users’ computers.
title: Unauthorised device management restores unwanted ScreenConnect access
affects:
  connectwise: ScreenConnect client installed through device management software
checked: 2026-12-29
sources:
  - label: Huntress investigations of device enrolment abuse
    url: https://www.huntress.com/blog/attackers-turn-mdm-into-remote-access
---

Huntress investigated cases involving fraudulent invitations that led to unauthorised device enrolment. Attackers then installed ScreenConnect through management software. In one case the client returned after removal. The investigation concerns affected devices and the control granted to a third party.
