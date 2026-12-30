---
selection: incident
entity: Synology Inc.
primary_use: Network storage and backup
since: 2000
base: New Taipei City, Taiwan
age_basis: Synology dates its founding to 2000. Its workforce figure covers the Taiwan operation only.
staff:
  size: "938"
  basis: Taiwan full-time staff, 2023 sustainability report
  source: https://fileres.synology.com/misc/download/www-res/corporate/Synology%20Corporate%20Sustainability%202023v2.pdf#page=35
checked: 2026-12-30
company_sources:
  - label: Synology company history
    url: https://www.synology.com/en-global/company
  - label: Synology sustainability report, headquarters
    url: https://fileres.synology.com/misc/download/www-res/corporate/Synology_Corporate_Sustainability%202023.pdf#page=6
hosting_note: Customers and MSPs maintain the operating systems on Synology appliances. Synology runs C2
  Backup as a hosted service.
hosting_sources:
  - label: Network storage
    url: https://kb.synology.com/en-me/UG/Syno_UsersGuide_NAServer_7_4/1
  - label: Personal storage
    url: https://bee.synology.com/en-af/BeeStation/software-specs
  - label: Cloud backup
    url: https://c2.synology.com/en-us/backup/personal/overview
products:
  - area: Network storage
    names:
      - DiskStation Manager (DSM)
    hosting: self-hosted
    source: https://kb.synology.com/en-me/UG/Syno_UsersGuide_NAServer_7_4/1
  - area: Personal storage
    names:
      - BeeStation OS
    hosting: self-hosted
    source: https://bee.synology.com/en-af/BeeStation/software-specs
  - area: Cloud backup
    names:
      - C2 Backup
    hosting: cloud
    source: https://c2.synology.com/en-us/backup/personal/overview
incident_review:
  checked: 2026-12-30
  note: SynoLocker affected older DSM devices. The more recent exploitation record links DSM and BeeStation OS
    through the same vulnerability. The notices do not establish a C2 service incident.
  sources:
    - label: Synology advisory SA-24:20
      url: https://www.synology.com/en-us/security/advisory/Synology_SA_24_20
    - label: Synology SynoLocker notice, 6 Aug 2014
      url: https://www.synology.com/en-global/company/news/article/Synology_Encourages_Users_to_Update_as_SynoLocker_Ransomware_Affects_Older_DSM_Versions/company/company/company/support/security_hotfix_dsm_4_3_3810_update_3
---

For an MSP, the same storage appliance can hold shared files and recovery copies. Verify the software branch, support status and availability of an independent restore point for each customer.
