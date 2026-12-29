---
date: 2026-12-24
date_basis: event
kind: vendor
status: confirmed
severity: medium
hosting: cloud
hosting_note: CloudRadial operated the affected development and billing services.
severity_reason: Read-only access covered customer and subscription information. Full card numbers were outside the exposed records.
title: Development system access exposes CloudRadial billing records
affects:
  cloudradial: Development system and part of the billing service
checked: 2026-12-29
sources:
  - label: CloudRadial notice, 25 December
    url: https://status.cloudradial.com/incident/1166129
---

CloudRadial found unauthorised access to a development system. The intruder obtained credentials that could read part of the billing system, including contact and subscription information. CloudRadial shut down the development system and removed access that evening.
