---
entity: Kaseya
primary_use: RMM and IT operations
staff:
  size: 4,000+
  basis: Company careers page
  source: https://www.kaseya.com/careers/life-at-kaseya/
since: 2000
base: Miami, Florida, US
age_basis: Kaseya began as a remote monitoring and management company in 2000.
checked: 2026-12-29
company_sources:
  - label: Company history and headquarters
    url: https://www.kaseya.com/company/
  - label: Datto background
    url: https://www.datto.com/about/
  - label: Customer mix
    url: https://www.kaseya.com/press-release/kaseya-appoints-rania-succar-as-chief-executive-officer/
  - label: Kaseya 365 product families
    url: https://www.kaseya.com/platform/kaseya-365/endpoint/
hosting_note: VSA supports SaaS and on-premises installations. Datto manages endpoints and backup appliances through hosted consoles. The Unitrends entry covers the locally deployed backup appliance, which can also copy data to cloud storage.
hosting_sources:
  - label: VSA options
    url: https://www.kaseya.com/products/kaseya-vsa/
  - label: Datto RMM
    url: https://www.datto.com/products/rmm/
  - label: Datto management portal
    url: https://www.datto.com/products/siris/
  - label: Unitrends deployment
    url: https://www.unitrends.com/media/downloads/resources/Forever-Cloud-FAQ.pdf#page=1
  - label: Kaseya product guide
    url: https://www.kaseya.com/products/
  - label: Pulseway releases for hosted and on-premises deployments
    url: https://www.pulseway.com/fr/products/whats-new
products:
  - area: VSA deployment
    names:
      - VSA
    source: https://www.kaseya.com/products/
    hosting: both
  - area: Cloud management
    names:
      - Datto RMM
    source: https://www.datto.com/products/rmm/
    hosting: cloud
  - area: Appliance management
    names:
      - Datto Backup Appliances
    source: https://www.datto.com/products/siris/
    hosting: cloud
  - area: Service operations
    names:
      - Autotask PSA
      - IT Glue
    source: https://www.kaseya.com/products/
    hosting: cloud
  - area: Security
    names:
      - INKY Advanced Email Security
      - Kaseya SIEM
      - SaaS Alerts
      - vPenTest
    source: https://www.kaseya.com/products/
    hosting: cloud
  - area: Endpoint suite
    names:
      - Kaseya 365 Endpoint
    source: https://www.kaseya.com/platform/kaseya-365/endpoint/
    hosting: cloud
  - area: User suite
    names:
      - Kaseya 365 User
    source: https://www.kaseya.com/platform/kaseya-365/user/
    hosting: cloud
  - area: Operations suite
    names:
      - Kaseya 365 Ops
    source: https://www.kaseya.com/platform/kaseya-365/ops/
    hosting: cloud
  - area: Business management
    names:
      - Kaseya BMS
      - ConnectBooster
      - audIT
    source: https://help.bms.kaseya.com/help/Content/Integration/other-kaseya-integrations.htm
    hosting: cloud
  - area: Risk and compliance
    names:
      - Dark Web ID
      - Graphus
      - Compliance Manager GRC
    source: https://help.bms.kaseya.com/help/Content/Integration/other-kaseya-integrations.htm
    hosting: cloud
  - area: Backup appliance
    names:
      - Unitrends
    source: https://www.unitrends.com/products/backup-and-disaster-recovery/backup-appliance/
    hosting: self-hosted
  - area: Remote management
    names:
      - Pulseway RMM
    hosting: both
    source: https://www.kaseya.com/press-release/kaseya-and-pulseway-unite-to-drive-innovation-for-it-professionals/
incident_review:
  checked: 2026-12-29
  note: The review includes VSA, Datto, IT Glue and Pulseway. Kaseya announced the formal integration of Pulseway in May 2025. The history identifies older activity under the product name, including misuse of earlier deployments.
  sources:
    - label: Kaseya response
      url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403584098961-Incident-Overview-Technical-Details
    - label: Early VSA findings
      url: https://www.esentire.com/security-advisories/kaseya-virtual-system-administrator
    - label: Kaseya public notice
      url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021
---

Kaseya supplies tools that MSPs use to manage endpoints, document networks and run service desks. A single VSA installation can serve several clients. **Counts of affected MSPs and downstream businesses describe different populations.**
