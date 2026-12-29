---
date: 2026-10-01
date_basis: notice
kind: misuse
status: confirmed
severity: medium
hosting: not-applicable
hosting_note: The analysis concerns downloads and local installations on targets’ computers.
severity_reason: Researchers found multiple remote agents distributed under false pretences. They did not establish the scale of access to recipient systems.
title: Phishing attachments spread additional remote management agents
affects:
  connectwise: ScreenConnect client
  kaseya: Datto remote management client
  n-able: N-able remote management software
checked: 2026-12-29
sources:
  - label: AhnLab October investigation
    url: https://asec.ahnlab.com/en/95751/
---

AhnLab reported a later wave of phishing campaigns in the second half of the year. Its analysts found ScreenConnect, Datto and N-able installers among the products used in the attacks.
