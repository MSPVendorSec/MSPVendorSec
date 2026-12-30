---
date: 2026-12-17
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The attacks involved the plug-in running on customer-managed web hosting servers.
severity_reason: The vendor confirmed exploitation involving access to protected functions and the potential to run commands on the server.
title: Two further backup plug-in flaws used in targeted attacks
affects:
  acronis: Acronis Backup plug-in for cPanel & WHM on Linux · CVE-2026-152070 and CVE-2026-152079
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-152070
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-152070
  - label: CISA exploitation record for CVE-2026-152079
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-152079
  - label: Acronis advisory SEC-12765
    url: https://security-advisory.acronis.com/advisories/SEC-12765
  - label: Acronis advisory SEC-12778
    url: https://security-advisory.acronis.com/advisories/SEC-12778
  - label: Canadian Centre for Cyber Security, AV26-1281
    url: https://www.cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281
  - label: Malaysia CERT assessment
    url: https://www.mycert.org.my/portal/advisory?id=MA-1524.122026
---

Acronis disclosed targeted use of CVE-2026-152070 and CVE-2026-152079 in customer deployments. The public accounts do not identify separate groups of victims, so the directory counts the joint disclosure once.
