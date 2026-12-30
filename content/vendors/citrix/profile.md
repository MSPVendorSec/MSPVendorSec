---
selection: incident
entity: Citrix (Cloud Software Group)
primary_use: Virtual workspaces and device management
since: 1989
base: Fort Lauderdale, Florida, US (Citrix office)
age_basis: Citrix dates its operations to 1989. Citrix and TIBCO combined in 2022. The workforce figure
  predates that transaction.
staff:
  size: ≈9,700
  basis: Citrix standalone, 31 Dec 2021, pre-merger
  source: https://www.sec.gov/Archives/edgar/data/877890/000087789022000019/ctxs-20211231.htm
checked: 2026-12-30
company_sources:
  - label: Citrix supplier profile and founding history
    url: https://www.citrix.com/content/dam/eds-citrix/documents/new-supplier-registration-form.pdf#page=5
  - label: Citrix offices
    url: https://www.citrix.com/contact/offices
  - label: Cloud Software Group history
    url: https://www.cloud.com/about-us
hosting_note: Citrix operates the DaaS control plane. Desktops and application servers can still run in a
  client environment. The self-managed edition and the hosted Endpoint Management service have distinct update
  processes.
hosting_sources:
  - label: Virtualisation infrastructure
    url: https://docs.citrix.com/us/en/citrix-daas/overview.html
  - label: Device management
    url: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
  - label: Application delivery
    url: https://www.citrix.com/solutions/improving-application-performance-and-security
  - label: Remote access
    url: https://support.citrix.com/external/article/CTX579459
products:
  - area: Managed desktop control plane
    names:
      - Citrix DaaS
    hosting: cloud
    source: https://docs.citrix.com/us/en/citrix-daas/overview.html
  - area: Virtualisation infrastructure
    names:
      - Citrix Virtual Apps and Desktops
    hosting: self-hosted
    source: https://docs.citrix.com/us/en/citrix-daas/overview.html
  - area: Device management
    names:
      - Citrix Endpoint Management cloud service
    hosting: cloud
    source: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
  - area: Application delivery
    names:
      - NetScaler ADC
    hosting: self-hosted
    source: https://www.citrix.com/solutions/improving-application-performance-and-security
  - area: Remote access
    names:
      - NetScaler Gateway
    hosting: self-hosted
    source: https://support.citrix.com/external/article/CTX579459
incident_review:
  checked: 2026-12-30
  note: Citrix’s corporate intrusion, the cloud device management incident and two separate NetScaler
    exploitation records place recovery duties with different parties. The NetScaler notices include steps
    after installing the fix.
  sources:
    - label: Citrix incident notice and action list
      url: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
    - label: Citrix initial notice, March 2019
      url: https://www.citrix.com/blogs/2019-03/citrix-investigating-unauthorized-access-to-internal-network
    - label: NetScaler security update, 26 Jun and 11 Jul 2025
      url: https://www.netscaler.com/blogs/2025-06/netscaler-critical-security-updates-for-cve-2025-6543-and-cve-2025-5777
    - label: NetScaler bulletin CTX579459, 10 Oct 2023 and revisions
      url: https://support.citrix.com/external/article/CTX579459
---

A client may use Citrix for application delivery without using the affected device service. Maintain an inventory of enrolled devices, enrolment credentials, certificates and the systems each service can reach.
