---
date: 2019-02
date_basis: event
kind: exploitation
status: reported
severity: critical
severity_reason: Investigators traced ransomware through a common integration to several MSPs and
  downstream clients.
hosting: self-hosted
hosting_note: ConnectWise identified an integration installed on partners’ on-premises VSA servers.
title: GandCrab spreads through the VSA and Manage integration
affects:
  connectwise: ConnectWise Manage integration with VSA
  kaseya: VSA integration with ConnectWise Manage
checked: 2026-12-29
sources:
  - label: TechTarget interviews
    url: https://www.techtarget.com/news/ConnectWise-plugin-flaw-exploited-in-ransomware-attacks-on-MSPs/840267/
  - label: Channel retrospective
    url: https://www.techtarget.com/news/MSPs-scramble-to-bolster-security-amid-ransomware-spike/839485/
  - label: ConnectWise statement reported by Dark Reading
    url: https://www.darkreading.com/cyberattacks-data-breaches/ransomware-attack-via-msp-locks-customers-out-of-systems
---

Investigators linked ransomware at multiple MSPs and their clients to an integration between the two products. Huntress identified at least four affected providers. The two vendor entries describe the **same campaign**.
