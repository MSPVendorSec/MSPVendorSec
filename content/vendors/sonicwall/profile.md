---
selection: incident
entity: SonicWall
primary_use: Network security and remote access
since: 1991
base: Milpitas, California, US
age_basis: The company traces its history to Sonic Systems, founded in 1991.
staff:
  size: 1,001–5,000
  basis: Public company profile, checked 30 Dec 2026
  source: https://www.linkedin.com/company/sonicwall/
checked: 2026-12-30
company_sources:
  - label: SonicWall at 30, company history
    url: https://www.sonicwall.com/ko-kr/news/sonicwall-turns-30-cybersecurity-pioneer-marks-three-decades-of-innovation
  - label: SonicWall corporate headquarters
    url: https://www.sonicwall.com/customers/contact-sales
hosting_note: MSPs manage physical or virtual appliances. An optional SonicWall service keeps firewall
  configuration backups in the cloud.
hosting_sources:
  - label: Network security
    url: https://www.sonicwall.com/support/knowledge-base/sonicwall-gen8-tz-and-nsa-firewalls-faq/kA1VN0000000RrW0AU
  - label: Remote access
    url: https://www.sonicwall.com/products/remote-access/secure-mobile-access-1000-series
  - label: Configuration backup
    url: https://www.sonicwall.com/support/notices/mysonicwall-cloud-backup-file-incident/kA1VN0000000RoD0AU
products:
  - area: Network security
    names:
      - TZ firewalls
      - NSa firewalls
    hosting: self-hosted
    source: https://www.sonicwall.com/support/knowledge-base/sonicwall-gen8-tz-and-nsa-firewalls-faq/kA1VN0000000RrW0AU
  - area: Remote access
    names:
      - Secure Mobile Access (SMA) 1000
    hosting: self-hosted
    source: https://www.sonicwall.com/products/remote-access/secure-mobile-access-1000-series
  - area: Configuration backup
    names:
      - MySonicWall Cloud Backup
    hosting: cloud
    source: https://www.sonicwall.com/support/notices/mysonicwall-cloud-backup-file-incident/kA1VN0000000RoD0AU
incident_review:
  checked: 2026-12-30
  note: The cloud backup incident affected stored firewall configurations. The later SMA advisory concerns
    exploitation of a locally managed appliance.
  sources:
    - label: SonicWall SMA 1000 advisory SNWLID-2026-0024
      url: https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024
    - label: SonicWall backup notice and revisions, Sep–Oct 2025
      url: https://www.sonicwall.com/support/notices/mysonicwall-cloud-backup-file-incident/kA1VN0000000RoD0AU
---

A firewall backup can carry sensitive configuration long after an appliance leaves service. Include stored copies and their credentials in the same client inventory as live firewalls and remote access gateways.
