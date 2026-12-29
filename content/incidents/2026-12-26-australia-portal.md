---
date: 2026-12-26
date_basis: event
kind: vendor
status: confirmed
severity: medium
severity_reason: A backup held encrypted integration keys. A limited reset followed and the
  investigation found no downstream impact.
hosting: cloud
hosting_note: The affected databases supported ConnectWise’s Australian portal. A linked PSA key
  does not establish an incident on the partner’s own PSA server.
title: Australian portal restored after suspicious database activity
affects:
  connectwise: Australia · Portal and PSA Classic integration
checked: 2026-12-29
sources:
  - label: ConnectWise Australian portal update, 27 December 2026
    url: https://www.connectwise.com/company/trust/advisories
---

ConnectWise investigated activity involving a database backup containing encrypted integration keys. It reset a limited set of partner keys and restored the portal on 27 December. ConnectWise reported no evidence of downstream impact and limited its finding to Australia.
