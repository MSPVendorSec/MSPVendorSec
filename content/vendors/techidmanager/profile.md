---
entity: TechIDManager by Ruffian Software
primary_use: Technician identity and privileged access
since: 2019
base: Greenville, South Carolina, US
age_basis: The company profile for TechIDManager lists 2019. Ruffian Software develops the product.
checked: 2026-12-29
staff:
  size: 2–10
  source: https://www.linkedin.com/company/techidmanager
  basis: LinkedIn company size band
company_sources:
  - url: https://www.linkedin.com/company/techidmanager
    label: Company background
  - url: https://techidmanager.com/wp-content/uploads/2024/06/TechIDManager-Data-Handling-and-encryption-of-credentials-6_26_24.pdf#page=1
    label: Company details
hosting_note: Ruffian Software offers hosting on its own servers or storage on the MSP’s servers. The provider chooses a deployment when licensing the service.
hosting_sources:
  - url: https://techidmanager.com/pricing/
    label: Service architecture
  - url: https://techidmanager.com/what-is-techidmanager/
    label: Deployment details
products:
  - area: Account management
    hosting: both
    names:
      - TechIDManager
    source: https://techidmanager.com/what-is-techidmanager/
  - area: Temporary privileges
    hosting: both
    names:
      - Just-in-time access
    source: https://techidmanager.com/
incident_review:
  checked: 2026-12-29
  note: The review included Ruffian Software and the hosted and self-hosted versions of TechIDManager. The public trust centre and vulnerability reporting information did not identify a confirmed compromise.
  sources:
    - url: https://techidmanager.com/techidmanager-trust-center/
      label: Trust centre
    - url: https://techidmanager.com/bug-bounty/
      label: Security issue reporting
---

TechIDManager creates individual technician accounts in client environments. An MSP can remove an employee’s access across customers without sharing a single administrator password.
