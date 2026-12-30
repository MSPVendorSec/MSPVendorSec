---
date: 2026-12-04
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The attacks involved the plug-in running on customer-managed web hosting servers.
severity_reason: Successful exploitation could expose sensitive information held on the affected servers. The vendor did not establish how much information was taken.
title: Attackers target access controls in the Acronis backup plug-in
affects:
  acronis: Acronis Backup plug-in for cPanel & WHM on Linux · CVE-2026-87887
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-87887
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-87887
  - label: Acronis advisory SEC-12645
    url: https://security-advisory.acronis.com/advisories/SEC-12645
  - label: Canadian Centre for Cyber Security, AV26-1230
    url: https://www.cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1230
  - label: BleepingComputer reporting
    url: https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/amp/
---

Acronis detected targeted exploitation of CVE-2026-87887 on cPanel & WHM installations. Canada’s Cyber Centre also recorded its addition to the US known exploited vulnerabilities catalogue. This disclosure concerns a different flaw from the September attacks.
