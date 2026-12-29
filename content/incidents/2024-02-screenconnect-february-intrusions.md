---
date: 2024-02
date_basis: event
kind: exploitation
status: confirmed
severity: high
severity_reason: Researchers observed successful intrusions into remote support installations.
hosting: self-hosted
hosting_note: The reports concern unpatched on-premises ScreenConnect installations. ConnectWise
  remediated its cloud service separately.
title: Attackers exploit unpatched ScreenConnect servers
affects:
  connectwise: ScreenConnect · on-premises
checked: 2026-12-29
sources:
  - label: ConnectWise bulletin
    url: https://www.connectwise.com/company/trust/security-bulletins/connectwise-screenconnect-23.9.8
  - label: Mandiant investigation
    url: https://cloud.google.com/blog/topics/threat-intelligence/initial-access-brokers-exploit-f5-screenconnect
  - label: Google Cloud incident review
    url: https://cloud.google.com/blog/topics/threat-intelligence/connectwise-screenconnect-hardening-remediation
---

Researchers observed intrusions at vulnerable ScreenConnect installations following disclosure of CVE-2024-1709. ConnectWise separately described patching hosted instances. The evidence relates to vulnerable installations and does not imply exposure for every user.
