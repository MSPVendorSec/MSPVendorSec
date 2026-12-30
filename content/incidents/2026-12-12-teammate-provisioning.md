---
date: 2026-12-12
date_basis: event
kind: exposure
status: confirmed
severity: medium
hosting: cloud
hosting_note: TeamMate paused its hosted API and provisioning interfaces.
severity_reason: An outsider accessed a file containing system credentials. The company found no evidence that anyone used them.
title: TeamMate rotates keys and pauses provisioning after file access
affects:
  teammate-technology: ConnecttoTeams API and provisioning portals
checked: 2026-12-30
sources:
  - label: TeamMate public timeline for the API and portals
    url: https://status.connecttoteams.com/incidents/1p1qjgcr5z5p
---

TeamMate suspended the API and portals during a review and key replacement. It reported restoration on 13 December and said calling, messaging and Teams integrations had continued operating. The disclosure distinguishes reading a file from subsequent use of the credentials.
