---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The web service is part of a firewall administered by the customer or its service provider.
severity_reason: Cisco confirmed attacks on a remote execution issue in edge firewall software. The numbers of devices and customers affected are unknown.
title: Cisco reports attacks on firewall VPN services
affects:
  cisco: Secure Firewall ASA and Threat Defense · CVE-2026-131524
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-131524
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-131524
  - label: Product security advisory
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV
---

Cisco said its incident response team learned of active exploitation in November. CISA publicly listed the flaw in December. A separate SSL VPN access advisory issued around the same time did not report malicious use.
