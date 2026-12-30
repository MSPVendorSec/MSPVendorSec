---
checked: 2026-12-30
question: How do you establish which tenants shared a management server and whether a compromise predated the fix?
request: A map of management access by tenant, patch records for both vCenter advisories and the evidence used
  to approve recovery.
cases:
  - event: 2026-12-15-vcenter-december
    title: Second vCenter directory issue
    scope: CVE-2026-123903 involved authentication in the directory service for vCenter. It is separate from the
      19 Nov disclosure.
    disclosure: Broadcom published this advisory on 24 Nov 2026. CISA added the issue on 15 Dec.
    containment: Broadcom listed release-specific patches and no workaround for this issue.
    recovery: Operators can verify the running build against the second advisory and review recent identity changes.
    follow_up: Broadcom provided a separate FAQ. The CISA notice does not identify each affected deployment.
    gap: How did the provider determine whether systems updated for the earlier issue still needed work?
    sources:
      - label: CISA exploitation record for CVE-2026-123903
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123903
      - label: Broadcom vCenter notice for CVE-2026-123903
        url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626
  - event: 2026-11-19-vcenter-november
    title: Earlier vCenter directory incident
    scope: Google researchers traced attacks against VMware management infrastructure to CVE-2026-123890.
    disclosure: Broadcom’s 19 Nov 2026 advisory came after activity that Google dated to early September.
    containment: Broadcom listed patched versions for vCenter and its platform bundles. It listed no workaround.
    recovery: A build check resolves patch status. Reviewing administrative access across the earlier period helps
      determine whether recovery requires further action.
    follow_up: Google published its forensic analysis and urged organisations to apply the security updates.
    gap: How far back do management and identity logs extend, and how were earlier sessions reviewed?
    sources:
      - label: CISA exploitation record for CVE-2026-123890
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123890
      - label: Broadcom vCenter notice for CVE-2026-123890
        url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495
      - label: Google Threat Intelligence Group incident analysis
        url: https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere
  - event: 2025-03-04-vmware-host-exploitation
    title: Virtualisation host updates
    scope: VMware reported evidence of exploitation in a set of issues affecting virtualisation products. The
      advisory maps each issue to the relevant product.
    disclosure: Broadcom and Canada’s Cyber Centre published notices on 4 Mar 2025.
    containment: Broadcom directed operators to fixes by product and supported release.
    recovery: Providers can verify each host after maintenance and investigate unexpected activity separately from
      version checks.
    follow_up: The Canadian advisory restated the exploitation warning. The bulletins give no count of affected
      customer environments.
    gap: How are independent hosts and supporting desktop virtualisation products included in the patch review?
    sources:
      - label: Broadcom VMSA-2025-0004, 4 Mar 2025
        url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390
      - label: Canadian Cyber Centre advisory, 4 Mar 2025
        url: https://www.cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av25-114
---

Broadcom listed fixes by component and version. Independent analysis places one vCenter attack before disclosure, giving operators a reason to look back beyond the patch window.
