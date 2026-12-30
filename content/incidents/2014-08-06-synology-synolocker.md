---
date: 2014-08-06
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The attacks affected DSM installations on customer storage appliances.
severity_reason: File encryption denied access to stored data and put recovery copies on the same device at risk.
title: SynoLocker encrypts files on older Synology storage devices
affects:
  synology: Older DiskStation Manager releases on NAS devices
checked: 2026-12-30
sources:
  - label: Synology SynoLocker notice, 6 Aug 2014
    url: https://www.synology.com/en-global/company/news/article/Synology_Encourages_Users_to_Update_as_SynoLocker_Ransomware_Affects_Older_DSM_Versions/company/company/company/support/security_hotfix_dsm_4_3_3810_update_3
---

Synology confirmed that ransomware was affecting devices missing a December 2013 fix. The company gave separate instructions for devices already showing symptoms and those that still needed an update.
