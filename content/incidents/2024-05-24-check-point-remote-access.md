---
date: 2024-05-24
date_basis: event
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: Gateway administrators had to deploy the fix in their own environments.
severity_reason: Attackers targeted access to protected networks and a gateway flaw exposed sensitive information.
title: Check Point investigates attacks against remote-access gateways
affects:
  check-point: Check Point network gateways configured for affected remote access services
checked: 2026-12-30
sources:
  - label: Check Point VPN response, May and June 2024
    url: https://blog.checkpoint.com/security/enhance-your-vpn-security-posture/
  - label: CISA confirms exploitation of CVE-2024-24919
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2024-24919
---

Check Point observed activity involving older local accounts and worked with customers to determine the cause. The company published revised guidance and a fix for CVE-2024-24919. Public reporting does not establish a compromise of every targeted organisation.
