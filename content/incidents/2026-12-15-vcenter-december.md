---
date: 2026-12-15
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: Affected vCenter Server instances are operated by customers or their infrastructure providers.
severity_reason: The exploited defect affected administrator access to the virtualisation control plane. The public record does not quantify downstream loss.
title: A second vCenter authentication issue enters the exploited catalog
affects:
  vmware: VMware vCenter Server directory service · CVE-2026-123903
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-123903
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123903
  - label: Product security advisory
    url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626
---

CISA recorded exploitation of a second vCenter directory issue. Broadcom assigned a different identifier and published separate remediation guidance. This entry uses the December confirmation date. The November incident is tracked independently.
