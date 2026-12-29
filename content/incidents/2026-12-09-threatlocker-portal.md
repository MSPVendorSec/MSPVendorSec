---
date: 2026-12-09
date_basis: event
kind: availability
status: confirmed
severity: medium
hosting: cloud
hosting_note: ThreatLocker took its own exposed servers offline for patching.
severity_reason: The precautionary shutdown disrupted availability. ThreatLocker reported that the attempted command was blocked and it found no evidence of further access.
title: ThreatLocker takes servers offline after blocking an intrusion attempt
affects:
  threatlocker: Portal and internet-facing servers
checked: 2026-12-29
sources:
  - label: ThreatLocker response review, 21 December
    url: https://www.threatlocker.com/resources/blog/inside-the-threatlocker-nemesiis-response-lessons-from-the-first-hours.html
  - label: Independent incident timeline
    url: https://dysruptionhub.com/incidents/profiles/threatlocker-2026-01/
---

A protection policy blocked an attempted action on a ThreatLocker server. The company took exposed servers offline, notified customers, patched the systems and reviewed its logs. It did not report successful execution of the blocked action.
