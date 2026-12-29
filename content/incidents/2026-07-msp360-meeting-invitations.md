---
date: 2026-07
date_basis: event
kind: misuse
status: reported
severity: high
severity_reason: The campaign gave attackers remote access to recipients’ devices.
hosting: not-applicable
hosting_note: The campaign installed an agent on recipients’ devices. The report identifies no affected management service.
title: Phishing campaign delivers two remote management tools
affects:
  msp360: MSP360 RMM
  connectwise: ScreenConnect client installed after the MSP360 agent
checked: 2026-12-29
sources:
  - label: Microsoft Defender investigation
    url: https://www.microsoft.com/en-us/security/blog/2026/09/29/phishing-abuses-rmm-tools-persistent-access/
---

Microsoft observed attackers using false meeting invitations to distribute an MSP360 RMM installer. The attackers then deployed ScreenConnect to maintain remote access on affected devices. The report describes unauthorised use of both products and does not identify a breach of either vendor.
