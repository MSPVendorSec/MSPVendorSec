---
date: 2024-10-23
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: Mandiant documented attacks on FortiManager appliances. Fortinet’s broader advisory also lists
  affected cloud releases.
severity_reason: Attackers took configuration data for downstream firewalls from a management server. Fortinet
  advised replacing the associated credentials.
title: FortiManager attacks expose configurations of managed devices
affects:
  fortinet: FortiManager appliances and managed device configuration data · CVE-2024-47575
checked: 2026-12-30
sources:
  - label: Fortinet advisory and recovery guidance FG-IR-24-423, Oct 2024
    url: https://www.fortiguard.com/psirt/FG-IR-24-423
  - label: Mandiant investigation, 23 Oct 2024
    url: https://cloud.google.com/blog/topics/threat-intelligence/fortimanager-zero-day-exploitation-cve-2024-47575
---

Mandiant reported activity dating to June and documented the theft of managed firewall configurations. Fortinet published fixes, recovery instructions and advice for credentials held on the affected system. Whether an attacker used those credentials at an individual client requires a separate investigation.
