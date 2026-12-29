---
date: 2026-12-20
date_basis: event
kind: vendor
status: investigating
severity: high
severity_reason: An intruder accessed production data. Thread took the platform offline and directly notified partners where it identified credentials, personal information or support content.
hosting: cloud
hosting_note: The activity occurred in Thread’s production service. ConnectWise gave separate instructions for partners with hosted and on-premises integrations.
title: Unauthorised access to Thread prompts partner notifications
affects:
  connectwise: Thread connections to PSA, Automate and RMM
  thread: Thread production platform and partner workspaces
  kaseya: Autotask and IT Glue connections to Thread
  halopsa: HaloPSA API connection to Thread
  hudu: Hudu API connection to Thread
  ninjaone: NinjaOne connections named in rotation guidance
  auvik: Auvik connections named in rotation guidance
  liongard: Liongard connections named in rotation guidance
  rewst: Rewst connections named in rotation guidance
  cloudradial: CloudRadial connections, no related sign-in found
checked: 2026-12-29
sources:
  - label: ConnectWise notice, 21 December 2026
    url: https://www.connectwise.com/company/trust/advisories
  - label: Thread service updates
    url: https://trust.getthread.com/updates
  - url: https://status.cloudradial.com/incident/1166793
    label: CloudRadial’s response
integration_only:
  - connectwise
  - kaseya
  - halopsa
  - hudu
  - ninjaone
  - auvik
  - liongard
  - rewst
  - cloudradial
---

Thread took its service offline on 20 December and restored it in stages. It notified partners where it identified affected data. The vendor advised all partners to rotate connected credentials and found no indication that key encryption had been defeated. A product named in its rotation guidance is not evidence that the partner system was accessed.
