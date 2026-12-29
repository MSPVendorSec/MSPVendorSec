---
date: 2026-11-11
date_basis: notice
kind: third-party
status: reported
severity: high
severity_reason: Investigators observed unauthorised remote clients on managed endpoints following access to partner consoles.
hosting: both
hosting_note: Huntress observed access to cloud-hosted panels. ConnectWise also reported targeting of on-premises installations. The evidence differs between the two groups.
title: SCKit campaign reaches managed endpoints through ScreenConnect consoles
affects:
  connectwise: ScreenConnect · third-party extensions
checked: 2026-12-29
sources:
  - label: ConnectWise updates, 11–16 November 2026
    url: https://www.connectwise.com/company/trust/advisories
  - label: Huntress on the hosted panels
    url: https://www.huntress.com/blog/sckit-worm-rogue-screenconnect
  - url: https://www.microsoft.com/en-us/security/blog/2026/11/13/sckit-abuses-screenconnect-deploy-remote-access-target-technician-sessions/
    label: Microsoft investigation of the SCKit campaign
---

Huntress and Microsoft traced unauthorised remote clients on managed computers to a campaign they called SCKit. ConnectWise investigated access to partner environments. It disabled independent extensions as a precaution. Installation of an extension alone did not establish compromise. ConnectWise reported no evidence of a breach of its infrastructure in this investigation.
