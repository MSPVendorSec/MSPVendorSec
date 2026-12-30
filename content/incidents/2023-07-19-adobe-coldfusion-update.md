---
date: 2023-07-19
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: Customers and hosting operators maintained the affected ColdFusion installations.
severity_reason: Observed attacks involved an access control failure on application servers that needed a follow-up fix.
title: Adobe confirms attacks on ColdFusion and issues another update
affects:
  adobe: Adobe ColdFusion · CVE-2023-38205
checked: 2026-12-30
sources:
  - label: Adobe bulletin APSB23-47, 19 Jul 2023
    url: https://helpx.adobe.com/security/products/coldfusion/apsb23-47.html
  - label: Rapid7 disclosure timeline, 19 Jul 2023
    url: https://www.rapid7.com/blog/post/2023/07/19/cve-2023-38205-adobe-coldfusion-access-control-bypass-fixed/
---

Adobe published another ColdFusion update after researchers found that an earlier fix was incomplete. Its 19 July bulletin acknowledged limited exploitation. Customers needed to check the installed release again and investigate possible activity before the replacement update.
