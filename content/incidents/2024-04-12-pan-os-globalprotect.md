---
date: 2024-04-12
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The advisory applied to customer-managed firewalls, including virtual machines run by customers
  in cloud environments.
severity_reason: Attackers could obtain privileged control and some devices required recovery beyond an update.
title: Palo Alto Networks discloses attacks on GlobalProtect firewalls
affects:
  palo-alto-networks: PAN-OS installations using affected GlobalProtect portal or gateway features
checked: 2026-12-30
sources:
  - label: Palo Alto Networks advisory, 12 Apr 2024
    url: https://security.paloaltonetworks.com/CVE-2024-3400
  - label: Unit 42 incident analysis and updates, Apr 2024
    url: https://unit42.paloaltonetworks.com/cve-2024-3400/
---

The vendor issued mitigations and fixes for CVE-2024-3400. Unit 42 described observed attacks and set out different recovery responses according to the evidence on each device. A patched firewall could still require investigation.
