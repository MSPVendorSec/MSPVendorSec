---
date: 2023-05
date_basis: event
kind: misuse
status: reported
severity: high
hosting: not-applicable
hosting_note: This case concerns an unauthorised client in the manufacturer’s network. The investigators did not implicate the vendor’s infrastructure.
severity_reason: Intruders remotely controlled a device and delivered ransomware to a second computer. Responders blocked execution there.
title: LockBit affiliates use ScreenConnect at a manufacturer
affects:
  connectwise: ScreenConnect · unauthorised instance on a desktop
checked: 2026-12-29
sources:
  - label: eSentire investigation of LockBit attacks
    url: https://www.esentire.com/blog/russia-linked-lockbit-ransomware-gang-attacks-an-msp-and-two-manufacturers
---

eSentire found that intruders had installed their own copy of ScreenConnect at a storage materials manufacturer and used it to deliver ransomware to another computer. Responders blocked the ransomware and isolated the device. A separate MSP case in the same report did not establish the initial access route and is excluded from the count.
