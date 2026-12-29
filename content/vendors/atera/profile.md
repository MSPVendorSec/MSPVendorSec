---
entity: Atera
primary_use: Remote monitoring and service desk
since: 2011
base: Tel Aviv, Israel
age_basis: The founding year refers to Atera.
checked: 2026-12-29
staff:
  size: 201–500
  source: https://www.linkedin.com/company/atera-networks/
  basis: LinkedIn company size band
company_sources:
  - url: https://www.linkedin.com/company/atera-networks/
    label: Company background
  - url: https://www.servicenow.com/content/dam/servicenow-assets/public/en-us/doc-type/resource-center/analyst-report/ar-payr-g2-spring-2026-enterprise-grid-report-itops.pdf#page=12
    label: Company details
hosting_note: Atera hosts the management console and service desk. Agents on managed endpoints carry out remote work.
hosting_sources:
  - url: https://www.atera.com/msp/
    label: Service architecture
  - url: https://www.channele2e.com/news/msp-software-provider-atera-raises-25m-from-k1
    label: Deployment details
products:
  - area: IT management
    hosting: cloud
    names:
      - Remote monitoring and management
      - Professional services automation
    source: https://www.atera.com/FAQ/
  - area: IT automation
    hosting: cloud
    names:
      - Robin by Atera
    source: https://www.linkedin.com/company/atera-networks/
  - area: Device services
    names:
      - Network discovery
    source: https://www.atera.com/faq/
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The history distinguishes the Microsoft 365 credential incident from campaigns that used legitimate Atera software and from attacks on an MSP’s own account.
  sources:
    - url: https://community.atera.com/discussion/1199/security-update-attempted-attack-thwarted-your-account-is-secure
      label: Vendor security update
    - url: https://www.obsidiansecurity.com/incident-watch/wider-saas-supply-chain-targeting-beyond-connectwise
      label: Obsidian investigation
    - url: https://status.atera.com/
      label: Service status
---

Atera combines device monitoring, remote support and ticket management. A provider can manage multiple customers from the same cloud service.
