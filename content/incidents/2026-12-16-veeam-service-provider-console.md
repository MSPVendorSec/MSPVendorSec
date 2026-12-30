---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: Service providers operate the affected console and its management server, including when hosted in a provider subscription.
severity_reason: Both flaws concern control of the administration server used to manage backup services. No downstream tenant count was established.
title: Exploitation confirmed for two Service Provider Console flaws
affects:
  veeam: Veeam Service Provider Console · CVE-2026-58072 and CVE-2026-58073
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-58072
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-58072
  - label: CISA exploitation record for CVE-2026-58073
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-58073
  - label: Product security advisory
    url: https://www.veeam.com/kb4893
  - label: Canadian Centre for Cyber Security, 17 Dec 2026
    url: https://www.cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777
  - label: Field Effect on the Canadian warning
    url: https://fieldeffect.com/blog/veeam-service-provider-console-vulnerabilities
---

A Canadian advisory reported exploitation in early December. CISA listed both flaws on 16 December. Veeam documents the corrections together in its console release. The sources do not establish that customers of every managed backup service were affected.
