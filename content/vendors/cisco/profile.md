---
selection: incident
entity: Cisco Systems, Inc.
primary_use: Managed networks, communications and access control
since: 1984
base: San Jose, California, US
age_basis: Cisco first incorporated in California in 1984. It reincorporated in Delaware in 2021.
staff:
  size: ≈82,400
  basis: Cisco FY2026 filing, 25 Jul 2026
  source: https://www.sec.gov/Archives/edgar/data/858877/000085887726000132/csco-20260725.htm
checked: 2026-12-30
company_sources:
  - label: Cisco FY2026 annual report
    url: https://www.cisco.com/c/dam/en_us/about/annual-report/2026-cisco-full-annual-report.pdf#page=20
  - label: Cisco headquarters and workforce, FY2026
    url: https://www.sec.gov/Archives/edgar/data/858877/000085887726000132/csco-20260725.htm
hosting_note: Firewall, mail and communications software can run in the customer or provider network. Cisco
  runs the Meraki dashboard and Duo identity service. Check each product and tenant separately.
hosting_sources:
  - label: Firewall and remote access
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV
  - label: Email
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW
  - label: Collaboration edge
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-vcs-static-cred-hr7EWZ8t
  - label: Telephony platform
    url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt
  - label: Network management
    url: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Meraki_Cloud_Architecture
  - label: Identity
    url: https://blogs.cisco.com/partner/cisco-duo-msp-your-trusted-identity-and-access-management-is-available-through-distribution
products:
  - area: Firewall and remote access
    names:
      - Cisco Secure Firewall ASA
      - Secure Firewall Threat Defense
    hosting: self-hosted
    source: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV
  - area: Email
    names:
      - Cisco Secure Email Gateway
    hosting: self-hosted
    source: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW
  - area: Collaboration edge
    names:
      - Cisco Expressway Series
    hosting: self-hosted
    source: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-vcs-static-cred-hr7EWZ8t
  - area: Telephony platform
    names:
      - Cisco BroadWorks
    hosting: self-hosted
    source: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt
  - area: Network management
    names:
      - Cisco Meraki Dashboard
    hosting: cloud
    source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Meraki_Cloud_Architecture
  - area: Identity
    names:
      - Cisco Duo for MSPs
    hosting: cloud
    source: https://blogs.cisco.com/partner/cisco-duo-msp-your-trusted-identity-and-access-management-is-available-through-distribution
incident_review:
  checked: 2026-12-30
  note: Cisco’s corporate intrusion and attacks against customer-managed products have separate timelines. The
    2024 ArcaneDoor investigation and the later firewall notice covered different issues.
  sources:
    - label: Cisco Firewall VPN advisory, CVE-2026-131524
      url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV
    - label: Cisco Email gateway advisory, CVE-2026-131530
      url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW
    - label: Cisco Expressway clusters advisory, CVE-2026-76466
      url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-vcs-static-cred-hr7EWZ8t
    - label: Cisco BroadWorks advisory, CVE-2026-20320
      url: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-bworks-xxe-uwUd7CEt
    - label: Cisco corporate incident response, 2022
      url: https://sec.cloudapps.cisco.com/security/center/resources/corp_network_security_incident
    - label: Cisco event response, 24 Apr 2024
      url: https://sec.cloudapps.cisco.com/security/center/resources/asa_ftd_attacks_event_response
---

A client can have different parties managing the internet edge, telephony and identity. Assign each Cisco advisory to the operator that can confirm release, configuration and recovery for the affected component.
