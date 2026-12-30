---
date: 2026-12-09
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The campaign targeted Windows servers running applications under IIS. The server operator is responsible for maintaining the underlying framework.
severity_reason: Investigators reported unauthorised code running on public web servers across organisations.
title: Attackers compromise ASP.NET applications in the NemesIIS campaign
affects:
  microsoft: .NET Framework and ASP.NET on IIS · CVE-2026-142748
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-142748
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-142748
  - label: Microsoft security update
    url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - label: Microsoft response to IIS and .NET exploitation
    url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
  - label: Trend Micro account of its own response
    url: https://www.trendmicro.com/ja_jp/about/announce/announces-20261215-01.html
---

CISA confirmed exploitation and Microsoft described attacks across exposed servers. The disclosure concerns the .NET Framework runtime. The Trend Micro portal record separately documents the company’s disclosure of data loss and its response.
