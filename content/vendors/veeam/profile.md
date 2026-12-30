---
selection: incident
entity: Veeam Software
primary_use: Managed backup, recovery and service provider administration
since: 2006
base: Seattle, Washington, US
age_basis: Veeam dates its business to 2006 and lists Seattle as headquarters. Individual services can
  contract through different Veeam entities.
staff:
  size: 7,000+
  basis: Company overview, checked 30 Dec 2026
  source: https://www.veeam.com/company/about.html
checked: 2026-12-30
company_sources:
  - label: Veeam company facts
    url: https://www.veeam.com/ai-information
  - label: Veeam history and team
    url: https://www.veeam.com/company/about.html
  - label: Veeam entities by service
    url: https://www.veeam.com/legal/privacy-notice.html
hosting_note: Providers administer the Service Provider Console and Backup & Replication servers. Veeam
  operates the infrastructure for its Data Cloud backup service.
hosting_sources:
  - label: Service provider management
    url: https://helpcenter.veeam.com/docs/vac/provider_user/capability.html
  - label: Backup infrastructure
    url: https://www.veeam.com/kb4649
  - label: SaaS backup
    url: https://www.veeam.com/products/veeam-data-cloud
products:
  - area: Service provider management
    names:
      - Veeam Service Provider Console
    hosting: self-hosted
    source: https://helpcenter.veeam.com/docs/vac/provider_user/capability.html
  - area: Backup infrastructure
    names:
      - Veeam Backup & Replication
    hosting: self-hosted
    source: https://www.veeam.com/kb4649
  - area: SaaS backup
    names:
      - Veeam Data Cloud
    hosting: cloud
    source: https://www.veeam.com/products/veeam-data-cloud
incident_review:
  checked: 2026-12-30
  note: The two console issues share one release and exploitation notice. Earlier ransomware activity concerned
    Backup & Replication. Neither record establishes an intrusion into Veeam Data Cloud.
  sources:
    - label: Veeam Service Provider Console bulletin KB4893
      url: https://www.veeam.com/kb4893
    - label: Veeam security bulletin KB4649, Sep 2024
      url: https://www.veeam.com/kb4649
---

An MSP may use one console to manage backups across customers. A recovery plan should allow access to a tested restore point even if that console or the backup server is under investigation.
