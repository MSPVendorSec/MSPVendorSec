---
date: 2026-12-26
date_basis: notice
kind: vendor
status: investigating
severity: high
severity_reason: Unauthorised access to a shared automation environment prompted credential rotation. The extent of access to individual customers remains uncertain.
hosting: cloud
hosting_note: The affected system was the Rewst Classic US service. Other regions and the newer platform were outside the reported scope.
title: Rewst blocks unauthorised access to Classic US
affects:
  rewst: Rewst Classic · US instance
  cipp: CIPP application credentials stored by some customers in Rewst Classic
  cloudradial: CloudRadial rotated keys associated with Rewst Classic US
  kaseya: Kaseya advised users to rotate credentials for Rewst connections
checked: 2026-12-29
sources:
  - label: Rewst US incident updates
    url: https://status-us.rewst.io/history/fd4f7ee563a73795
  - label: Field Effect assessment
    url: https://fieldeffect.com/blog/rewst-classic-us-security-incident
  - url: https://status.cloudradial.com/incident/1167793
    label: CloudRadial key rotation
  - label: Archived Kaseya response
    url: https://incidents.fru.dev/incidents/kaseya-nclttjw5jt2y
  - label: Huntress response for CIPP and other connected applications
    url: https://support.huntress.io/hc/en-us/articles/59000591191571-2026-December-Rewst-Vulnerability
integration_only:
  - cipp
  - cloudradial
  - kaseya
---

Rewst reported unauthorised access to its Classic US environment. It restored the service and asked Classic users to rotate integration credentials and secrets stored in organisation variables. Its investigation continued. Rewst said it found no evidence of impact on other Classic regions or on the newer platform. Huntress disabled some connected applications as a precaution, including CIPP where a secret was stored in Rewst Classic. It reported no evidence of unauthorised access through those applications in the activity it reviewed.
