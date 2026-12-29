---
entity: Acronis
primary_use: Backup and cyber protection
staff:
  size: 1,800+
  basis: As at Dec 2025
  source: https://staticfiles.acronis.com/downloads/992b1cd1b4ddb2459f476ee892bbce84#page=5
since: 2003
base: Schaffhausen, Switzerland
age_basis: Acronis was founded in Singapore in 2003 and is now based in Switzerland.
checked: 2026-12-29
company_sources:
  - label: Company profile
    url: https://www.acronis.com/en/company/
  - label: Company history
    url: https://staticfiles.acronis.com/downloads/992b1cd1b4ddb2459f476ee892bbce84#page=5
hosting_note: Acronis offers the Cyber Platform as a hosted service or a dedicated installation. The protection modules here refer to the standard cloud service. Cyber Infrastructure runs on customer or provider servers. Cyber Frame supports Acronis and partner deployments.
hosting_sources:
  - label: Cyber Platform deployment
    url: https://care.acronis.com/s/article/Acronis-Cyber-Protect-Cloud-renamed-to-Acronis-Cyber-Platform?language=en_US
  - label: Cyber Infrastructure
    url: https://www.acronis.com/en/support/documentation/AcronisCyberProtect_16/about-cyber-infrastructure.html
  - label: Cyber Frame hosting
    url: https://www.acronis.com/en/platform/cyber-frame/
  - label: Cloud Security installation
    url: https://www.acronis.com/en/products/cloud-security/features/
  - label: Cloud modules
    url: https://www.acronis.com/en/resource-center/resource/acronis-cyber-protect-cloud-datasheet/
  - label: Backup plug-in deployment guide
    url: https://www.acronis.com/en/support/documentation/WHMCPanel/installing-plugin.html
products:
  - area: Cyber Platform
    names:
      - Acronis Cyber Platform (formerly Cyber Protect Cloud)
    source: https://care.acronis.com/s/article/Acronis-Cyber-Protect-Cloud-renamed-to-Acronis-Cyber-Platform?language=en_US
    hosting: both
  - area: Cloud operations
    names:
      - Acronis RMM
      - Acronis PSA
    source: https://www.acronis.com/en/resource-center/resource/acronis-cyber-protect-cloud-datasheet/
    hosting: cloud
  - area: Protection modules
    names:
      - Backup
      - Disaster recovery
      - Email security
      - EDR
      - XDR
    source: https://www.acronis.com/en/resource-center/resource/acronis-cyber-protect-cloud-datasheet/
    hosting: cloud
  - area: Customer infrastructure
    names:
      - Acronis Cyber Infrastructure
      - Acronis Cloud Security
    source: https://www.acronis.com/en/products/
    hosting: self-hosted
  - area: Virtual infrastructure
    names:
      - Acronis Cyber Frame
    source: https://www.acronis.com/en/platform/cyber-frame/
    hosting: both
  - area: Standalone software
    names:
      - Acronis True Image
      - Acronis VSS Doctor
    source: https://www.acronis.com/en/products/
    hosting: not-applicable
  - area: Web hosting backups
    names:
      - Acronis Backup plug-in for cPanel & WHM
    hosting: self-hosted
    source: https://dl.acronis.com/u/pdf/Acronis_Backup_plugin_for_cPanel_en-US.pdf#page=10
incident_review:
  checked: 2026-12-29
  note: The review covered infrastructure, customer support, the advisory database and web hosting software. The cPanel & WHM attacks involved plug-ins on hosting servers. The reports do not establish access to the shared Cyber Protect Cloud service.
  sources:
    - label: Support investigation
      url: https://www.acronis.com/en/blog/posts/acronis-security-incident-analysis/
    - label: Advisory database entry
      url: https://security-advisory.acronis.com/updates/UPD-2310-2b2f-a006
    - label: NHS England alert
      url: https://digital.nhs.uk/cyber-alerts/2024/cc-4532
---

Acronis combines backup, endpoint management and security for service providers. Distinguish the **service provider console** from the infrastructure used to store backups and from the channels customers use to transfer diagnostic files.
