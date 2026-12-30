---
selection: incident
entity: VMware (Broadcom)
primary_use: Virtualisation and private cloud management
since: 1998
base: Palo Alto, California, US (pre-acquisition)
age_basis: The year and location describe VMware before Broadcom acquired it on 22 Nov 2023. The historical
  workforce figure excludes later changes under Broadcom.
staff:
  size: About 38,300
  basis: VMware worldwide at 3 Feb 2023, before acquisition
  source: https://www.sec.gov/Archives/edgar/data/1124610/000112461023000041/vmw2023ars.pdf#page=109
checked: 2026-12-30
company_sources:
  - label: VMware company background, p. 9
    url: https://www.vmware.com/content/dam/digitalmarketing/vmware/en/pdf/cloud/SOC%203%20Report%20Horizon%20Cloud%20on%20Azure.pdf#page=9
  - label: Broadcom acquisition announcement, 22 Nov 2023
    url: https://investors.broadcom.com/news-releases/news-release-details/broadcom-completes-acquisition-vmware
  - label: VMware FY2023 annual filing
    url: https://www.sec.gov/Archives/edgar/data/1124610/000112461023000041/vmw2023ars.pdf#page=109
hosting_note: An MSP or customer manages vCenter and the hosts it controls. An installation can run at a
  provider’s facility and still require the operator to apply the updates.
hosting_sources:
  - label: Private cloud
    url: https://blogs.vmware.com/cloud-foundation/2025/07/28/planning-a-successful-vmware-cloud-foundation-9-0-deployment/
  - label: Virtualisation
    url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390
products:
  - area: Private cloud
    names:
      - VMware Cloud Foundation
      - VMware vSphere
      - VMware vCenter Server
    hosting: self-hosted
    source: https://blogs.vmware.com/cloud-foundation/2025/07/28/planning-a-successful-vmware-cloud-foundation-9-0-deployment/
  - area: Virtualisation
    names:
      - VMware ESXi
      - VMware Workstation
      - VMware Fusion
    hosting: self-hosted
    source: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390
incident_review:
  checked: 2026-12-30
  note: Two distinct vCenter issues have separate advisories and evidence dates. The March 2025 virtualisation
    bulletin has its own history of exploitation.
  sources:
    - label: Broadcom vCenter notice for CVE-2026-123903
      url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39626
    - label: Broadcom vCenter notice for CVE-2026-123890
      url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/39495
    - label: Broadcom VMSA-2025-0004, 4 Mar 2025
      url: https://support.broadcom.com/web/ecx/support-content-notification/-/external/content/SecurityAdvisories/0/25390
---

A provider managing virtual infrastructure must identify which customers share each management server. Map the dependencies between identity services, vCenter and individual hosts before scheduling recovery work.
