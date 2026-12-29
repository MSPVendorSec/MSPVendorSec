---
date: 2026-09-15
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The attacks involved the plug-in running on customer-managed web hosting servers.
severity_reason: Acronis confirmed exploitation of a flaw that could raise an attacker’s privileges on a hosting server.
title: Acronis reports attacks on web hosting backup plug-in
affects:
  acronis: Acronis Backup plug-in for cPanel & WHM on Linux
checked: 2026-12-29
sources:
  - label: Acronis advisory SEC-10986
    url: https://security-advisory.acronis.com/advisories/SEC-10986
  - label: BleepingComputer coverage of the September update
    url: https://www.bleepingcomputer.com/news/security/acronis-warns-of-actively-exploited-flaw-in-its-cpanel-backup-plugin/amp/
---

Acronis reported limited, targeted attacks involving CVE-2026-87886 in cPanel & WHM deployments. Its update covered additional software, but the public report of exploitation was specific to cPanel & WHM.
