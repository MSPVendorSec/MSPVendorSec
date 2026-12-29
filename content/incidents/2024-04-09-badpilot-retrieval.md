---
date: 2024-04-09
date_basis: event
kind: misuse
status: confirmed
severity: high
hosting: not-applicable
hosting_note: Microsoft describes agents on compromised servers, with no indication that the remote management provider was breached.
severity_reason: The operators gained persistent control of systems after exploiting an unrelated service.
title: Investigators link remote agents to the BadPilot campaign
affects:
  atera: Atera remote management agent
checked: 2026-12-29
sources:
  - label: Microsoft Threat Intelligence, February 2025
    url: https://www.microsoft.com/en-us/security/blog/2025/02/12/the-badpilot-campaign-seashell-blizzard-subgroup-conducts-multiyear-global-access-operation/
---

Microsoft observed the group it calls Seashell Blizzard using legitimate management software to maintain access. It documented retrieval of an Atera installer during activity on 9 and 10 April.
