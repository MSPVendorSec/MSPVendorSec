---
selection: incident
entity: Fortinet, Inc.
primary_use: Firewalls, edge security and central administration
since: 2000
base: Sunnyvale, California, US
age_basis: Fortinet dates its founding to 2000, the year it incorporated in Delaware.
staff:
  size: 15,109
  basis: Fortinet, 31 Dec 2025
  source: https://www.sec.gov/Archives/edgar/data/1262039/000126203926000007/ftnt-20251231.htm
checked: 2026-12-30
company_sources:
  - label: Fortinet history
    url: https://www.fortinet.com/content/dam/fortinet/assets/reports/fortinet-2025-sustainability-report.pdf#page=3
  - label: Corporate location and incorporation, 2025 filing
    url: https://www.sec.gov/Archives/edgar/data/1262039/000126203926000007/ftnt-20251231.htm
hosting_note: The gateway and its manager may have separate operators. Fortinet offers hosted management
  services alongside appliances and virtual editions. Record the actual management plane as well as the
  protected site.
hosting_sources:
  - label: Network protection
    url: https://www.fortinet.com/products/next-generation-firewall
  - label: Web application firewall
    url: https://www.fortinet.com/products/web-application-firewall/fortiweb
  - label: Management and analytics
    url: https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Data_Privacy_Practices.pdf#page=28
  - label: Endpoint administration
    url: https://filestore.fortinet.com/docs.fortinet.com/forticlient/Safe_Deployment_Practice-Fortinet.pdf#page=2
  - label: FortiClient Cloud deployment
    url: https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Data_Privacy_Practices.pdf#page=14
  - label: FortiGate as a Service
    url: https://www.fortinet.com/products/fortigate-as-a-service
products:
  - area: Network protection
    names:
      - FortiGate
      - FortiOS
    hosting: self-hosted
    source: https://www.fortinet.com/products/next-generation-firewall
  - area: Web application firewall
    names:
      - FortiWeb appliances
    hosting: self-hosted
    source: https://www.fortinet.com/products/web-application-firewall/fortiweb
  - area: Management and analytics
    names:
      - FortiManager
      - FortiAnalyzer
    hosting: both
    source: https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Data_Privacy_Practices.pdf#page=28
  - area: Endpoint administration
    names:
      - FortiClient
      - FortiClient EMS
    hosting: both
    source: https://filestore.fortinet.com/docs.fortinet.com/forticlient/Safe_Deployment_Practice-Fortinet.pdf#page=2
incident_review:
  checked: 2026-12-30
  note: The 2024 FortiManager investigation concerned configuration data on a management system. A separate
    corporate file disclosure and the 2026 FortiManager and FortiWeb notices have their own histories.
  sources:
    - label: Fortinet FortiManager advisory FG-IR-26-290
      url: https://www.fortiguard.com/psirt/FG-IR-26-290
    - label: Fortinet FortiWeb advisory FG-IR-26-280
      url: https://www.fortiguard.com/psirt/FG-IR-26-280
    - label: Fortinet statement, 12 Sep 2024
      url: https://www.fortinet.com/blog/business-and-technology/notice-of-recent-security-incident
    - label: Fortinet advisory and recovery guidance FG-IR-24-423, Oct 2024
      url: https://www.fortiguard.com/psirt/FG-IR-24-423
---

One management server may store information about devices for many clients. Identify the operator of that server, its access to customer networks and the credentials that need replacing after loss of control.
