---
date: 2025-09-17
date_basis: notice
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: SonicWall stored the affected copies in its cloud backup service. The firewalls themselves run
  in customer environments.
severity_reason: An intruder accessed sensitive firewall configurations and customers needed to review and
  replace credentials.
title: SonicWall reports unauthorised access to cloud firewall backups
affects:
  sonicwall: MySonicWall firewall configuration backups
checked: 2026-12-30
sources:
  - label: SonicWall backup notice and revisions, Sep–Oct 2025
    url: https://www.sonicwall.com/support/notices/mysonicwall-cloud-backup-file-incident/kA1VN0000000RoD0AU
  - label: SonicWall investigation with Mandiant, Oct 2025
    url: https://www.sonicwall.com/it-it/blog/cloud-backup-security-incident-investigation-complete-and-strengthened-cyber-resilience
  - label: SonicWall credential recovery tools
    url: https://www.sonicwall.com/support/knowledge-base/kA1VN0000000RoD0AU
---

SonicWall disclosed an incident on 17 September. Its October findings with Mandiant changed the scope of the response. Administrators needed to review the final list of affected copies and remediate credentials across the associated devices.
