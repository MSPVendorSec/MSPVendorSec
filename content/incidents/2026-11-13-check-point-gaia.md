---
date: 2026-11-13
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The vulnerable component runs on a deployed Gaia gateway or management server.
severity_reason: The exploited permissions issue put privileged control of deployed security systems at risk. An existing local account is relevant to the scope.
title: Check Point confirms attacks on local access controls in Gaia
affects:
  check-point: Gaia OS on Check Point gateways and management systems · CVE-2026-123039
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-123039
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123039
  - label: Check Point public community security advisory
    url: https://community.checkpoint.com/t5/General-Topics/ACTION-REQUIRED-Security-Advisory-Three-Vulnerabilities-Fixed-in/td-p/284887
---

Check Point and CISA recorded exploitation in affected Gaia products. The disclosure covers several roles in a network deployment. Affected configurations and the scope of any unauthorised changes need separate review.
