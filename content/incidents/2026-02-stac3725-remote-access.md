---
date: 2026-02
date_basis: event
kind: misuse
status: reported
severity: high
hosting: not-applicable
hosting_note: The report describes software installed in the victim network. It identifies no compromise of a ScreenConnect hosting service.
severity_reason: The attackers established privileged, persistent remote control of compromised machines.
title: Intruders install ScreenConnect after compromising remote access infrastructure
affects:
  connectwise: ScreenConnect · intruder-controlled client
checked: 2026-12-29
sources:
  - label: Sophos Counter Threat Unit research on STAC3725
    url: https://www.sophos.com/en-us/blog/qemu-abused-to-evade-detection-and-enable-ransomware-delivery
---

Sophos first observed the STAC3725 campaign in February. The attackers obtained initial access through a separate Citrix product and installed a ScreenConnect client to maintain remote control of the affected systems.
