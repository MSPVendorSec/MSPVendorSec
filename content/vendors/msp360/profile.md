---
entity: MSP360
primary_use: Managed backup and RMM
staff:
  size: 51–200
  basis: LinkedIn size range
  source: https://www.linkedin.com/company/msp-360
since: 2011
base: Pittsburgh, Pennsylvania, US
age_basis: The company describes 2011 as its establishment year and identifies CloudBerry Lab as its
  former name.
checked: 2026-12-29
company_sources:
  - label: Company profile
    url: https://www.msp360.com/company/
  - label: Head office
    url: https://www.msp360.com/contact/
hosting_note: The hosted console coordinates the managed products. The backup destination can be
  local or remote. The destination does not determine who hosts the console.
hosting_sources:
  - label: Managed console
    url: https://get.msp360.com/paid/sbackupgeneral
  - label: Storage destinations
    url: https://www.msp360.com/backup/msp-backup
  - label: MSP services
    url: https://www.msp360.com/msp-software/
products:
  - area: Data protection
    names:
      - MSP360 Managed Backup
      - Managed Backup for Microsoft 365
      - Managed Backup for Google Workspace
    source: https://www.msp360.com/msp-software/
    hosting: cloud
  - area: Endpoint operations
    names:
      - MSP360 RMM
      - Managed Connect
    source: https://www.msp360.com/msp-software/
    hosting: cloud
  - area: Help desk
    names:
      - MSP360 Ticketing
    source: https://www.msp360.com/rmm/
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The review covered MSP360 and CloudBerry Lab, including service announcements. A documented
    attack affecting availability is included even when no customer data loss was established.
  sources:
    - label: Service history
      url: https://status.msp360.com/
    - label: October status record
      url: https://status.msp360.com/incidents/99
---

MSP360 gives providers a central view of backup jobs, endpoint health and remote support. The **service console and backup storage** can fail independently. During an incident, distinguish missed jobs from delayed reports and damage to existing backups.
