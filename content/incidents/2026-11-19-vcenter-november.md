---
date: 2026-11-19
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The affected directory ran inside customer or provider vCenter deployments.
severity_reason: Investigators traced unauthorised access to a central system used to administer virtual infrastructure.
title: Investigators trace vCenter administrator access to attacks in September
affects:
  vmware: VMware vCenter Server directory service · CVE-2026-123890
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-123890
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123890
  - label: Product security advisory
    url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495
  - label: Google Threat Intelligence Group incident analysis
    url: https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere
---

Google researchers tied the activity to incidents as early as September. Broadcom disclosed the issue in November. Its scope concerns control of deployed virtualisation infrastructure. A different vCenter finding followed in December.
