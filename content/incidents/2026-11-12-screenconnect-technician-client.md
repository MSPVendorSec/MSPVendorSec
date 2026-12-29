---
date: 2026-11-12
date_basis: event
kind: exploitation
status: confirmed
severity: high
severity_reason: Huntress observed an attacker run software on an MSP technician’s computer and
  establish unauthorised remote access.
hosting: not-applicable
hosting_note: The affected component was the technician’s local ScreenConnect client. Affected
  server hosting was not the basis of the incident.
title: Attack on a ScreenConnect client compromises a technician’s workstation
affects:
  connectwise: ScreenConnect technician client · CVE-2026-84869
checked: 2026-12-29
sources:
  - label: Huntress incident response findings
    url: https://www.huntress.com/blog/cve-2026-84869-screenconnect-technician-exploitation
  - label: Microsoft on the separate client and server access paths
    url: https://www.microsoft.com/en-us/security/blog/2026/11/13/sckit-abuses-screenconnect-deploy-remote-access-target-technician-sessions/
---

Huntress confirmed an intrusion at an MSP on 12 November. It also identified earlier exposure of technicians in October. The confirmed event concerns the client software on a workstation. The 11 November report covers separate access to management consoles.
