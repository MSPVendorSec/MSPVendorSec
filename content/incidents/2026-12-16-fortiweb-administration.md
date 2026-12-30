---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The notice concerns deployed FortiWeb administration interfaces.
severity_reason: The affected administrative interface can expose control of web application protection settings. Fortinet documented active exploitation.
title: Fortinet reports attacks on FortiWeb access controls
affects:
  fortinet: FortiWeb management interface · CVE-2026-142383
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-142383
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-142383
  - label: Product security advisory
    url: https://www.fortiguard.com/psirt/FG-IR-26-280
---

Fortinet separately identified attacks targeting FortiWeb and published guidance for affected installations. The issue is distinct from attacks on the FortiManager product. The CISA listing date records public confirmation.
