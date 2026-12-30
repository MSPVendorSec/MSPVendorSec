---
date: 2023-03-29
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The software ran on operator-managed monitoring servers.
severity_reason: Successful attacks could give control of monitoring systems to a botnet.
title: Researchers observe botnet attacks against Cacti servers
affects:
  cacti: Cacti monitoring installations affected by CVE-2022-46169
checked: 2026-12-30
sources:
  - label: FortiGuard Labs campaign report, 29 Mar 2023
    url: https://www.fortinet.com/blog/threat-research/moobot-strikes-again-targeting-cacti-and-realtek-vulnerabilities
  - label: FortiGuard patch chronology
    url: https://filestore.fortinet.com/fortiguard/outbreak_alert/cacti_command_injection_vulnerability/report.pdf
  - label: Cacti project security advisory
    url: https://github.com/Cacti/cacti/security/advisories/GHSA-6p93-p743-35gf
---

FortiGuard Labs linked attacks against vulnerable Cacti installations to malware distribution campaigns in early 2023. A corrected version had already been released. The report also covered other products, so its overall activity counts cannot be attributed to Cacti alone.
