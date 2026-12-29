---
date: 2025-06
date_basis: event
kind: misuse
status: confirmed
severity: high
hosting: cloud
hosting_note: The attacker used the provider’s instance of the hosted management service.
severity_reason: Intruders used privileged access across three organisations. Responders intervened before the incident escalated.
title: Attack on an MSP’s Atera account reaches three clients
affects:
  atera: MSP-operated Atera account and client endpoints
checked: 2026-12-29
sources:
  - label: Huntress incident analysis
    url: https://www.huntress.com/blog/remote-monitoring-management-tools-gateway-for-attacks-on-msp-pt-1
  - label: Huntress June and July review
    url: https://www.huntress.com/threat-library/adversary-tactics/july-2025
---

Huntress investigated a compromised MSP account and identified activity at three downstream customers. Its team isolated affected systems and worked with the MSP to contain the attack. The report attributes the access to the provider’s account.
