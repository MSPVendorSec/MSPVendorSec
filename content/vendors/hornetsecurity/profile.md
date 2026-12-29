---
entity: Hornetsecurity
primary_use: Microsoft 365 security and backup
since: 2007
base: Hannover, Germany
age_basis: The date refers to the Hannover business that became Hornetsecurity, before its acquisition by Proofpoint.
checked: 2026-12-29
staff:
  size: "573"
  source: https://www.msp-navigator.com/vendors/hornetsecurity
  basis: MSP Navigator estimate for the Hornetsecurity business
company_sources:
  - url: https://www.hornetsecurity.com/en/blog/a-decade-of-skyrocketing-hornets/
    label: Company background
  - url: https://www.proofpoint.com/us/newsroom/press-releases/proofpoint-completes-acquisition-hornetsecurity
    label: Company details
  - url: https://www.proofpoint.com/us/newsroom/press-releases/proofpoint-launches-dedicated-msp-business-unit-and-introduces-365-total
    label: Corporate history
hosting_note: MSPs can manage customer tenants through a cloud console. VM Backup and the off-site server can operate on the provider’s own infrastructure.
hosting_sources:
  - url: https://www.hornetsecurity.com/en/solutions-for-msps/
    label: Service architecture
  - url: https://www.hornetsecurity.com/en/services/vm-backup/download-tools/
    label: Deployment details
  - url: https://go.hornetsecurity.com/downloads/Fact_Sheet_365_Total_Backup_EN.pdf#page=2
    label: Product documentation
products:
  - area: Email and tenant security
    hosting: cloud
    names:
      - 365 Total Protection
    source: https://www.proofpoint.com/us/newsroom/press-releases/proofpoint-launches-dedicated-msp-business-unit-and-introduces-365-total
  - area: Permission management
    hosting: cloud
    names:
      - 365 Permission Manager
    source: https://www.hornetsecurity.com/en/solutions-for-msps/
  - area: Cloud recovery
    hosting: cloud
    names:
      - Microsoft 365 Backup
    source: https://go.hornetsecurity.com/downloads/Fact_Sheet_365_Total_Backup_EN.pdf#page=2
  - area: Virtual machine recovery
    hosting: self-hosted
    names:
      - VM Backup (formerly Altaro)
      - Offsite Backup Server
    source: https://www.hornetsecurity.com/en/services/vm-backup/download-tools/
incident_review:
  checked: 2026-12-29
  note: The December 2026 partner portal incident concerns Unifyr. Notices about threats detected by Hornetsecurity in other organisations’ email do not establish a breach of its own protection systems.
  sources:
    - url: https://frenchbreaches.com/en/blog/hornetsecurity-proofpoint-unifyr-cyberattack-passwords
      label: Partner portal incident report
    - url: https://csirt.hornetsecurity.com/CSIRT_HORNETSECURITY_RFC2350.pdf#page=8
      label: Security response team charter
    - url: https://support.hornetsecurity.com/hc/en-us/articles/360012267278-System-Status-Website
      label: Service status instructions
---

Hornetsecurity supplies multi-tenant email protection, permission management and backup products to MSPs. Proofpoint acquired the business in 2025 and subsequently announced a dedicated MSP division.
