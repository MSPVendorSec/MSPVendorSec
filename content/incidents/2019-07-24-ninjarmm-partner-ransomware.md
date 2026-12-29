---
date: 2019-07-24
date_basis: event
kind: misuse
status: confirmed
severity: high
hosting: cloud
hosting_note: The attackers used a partner’s account on the hosted management service. The installed agents were the route to the affected computers.
severity_reason: Ransomware was distributed to several endpoints through one partner account. The report does not establish destructive effects across multiple client organisations.
title: Attackers use an MSP’s NinjaRMM account to distribute ransomware
affects:
  ninjaone: NinjaRMM · one partner account
checked: 2026-12-29
sources:
  - label: CRN reporting on NinjaRMM’s partner notice
    url: https://www.crn.com/news/channel-programs/ninjarmm-partner-used-to-seed-ransomware
  - label: Dated MSP discussion reproducing the notice
    url: https://www.reddit.com/r/msp/comments/chftxh
---

NinjaRMM, now NinjaOne, notified partners that attackers had obtained access to an MSP’s account and spread ransomware to multiple endpoints. The company suspected reuse of a browser session. It described the case as limited to one provider.
