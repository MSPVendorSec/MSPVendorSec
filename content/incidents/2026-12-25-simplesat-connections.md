---
date: 2026-12-25
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: The affected credentials were stored in Simplesat’s hosted integration platform.
severity_reason: The incident involved integration credentials and confirmed retrieval of feedback from two partners through the connected service.
title: Intruder reads Simplesat connection details and integration keys
affects:
  simplesat: Simplesat integration platform and customer connections
  cloudradial: Simplesat connection to CloudRadial customer feedback
  kaseya: Autotask and Kaseya BMS connections identified for precautionary credential rotation
checked: 2026-12-29
sources:
  - label: CloudRadial incident notice, 28 December
    url: https://status.cloudradial.com/incident/1168584
  - label: Customer copy of Simplesat’s notification
    url: https://www.reddit.com/r/msp/comments/1yvtv5j/simplesat_api_key_compromise/
  - label: MSP Brief coverage
    url: https://mspbrief.com/news/2026-12-28-1538-cloudradial-resets-simplesat-api-keys-after-simplesat
  - url: https://incidents.fru.dev/incidents/kaseya-hlbswyp3b0b9
    label: Kaseya advisory archived 28 December
integration_only:
  - cloudradial
  - kaseya
---

Simplesat notified customers that an intruder had read connection details. CloudRadial reported unusual requests from Simplesat that returned one page of feedback for two partners. CloudRadial reset associated keys on 28 December. This does not establish access to every connected account.
