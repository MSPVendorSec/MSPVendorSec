---
date: 2026-10-16
date_basis: notice
kind: vendor
status: confirmed
severity: high
severity_reason: Unauthorised access to application identities and a prolonged service suspension
  affected Microsoft 365 administration. The extent of tenant impact remains uncertain.
hosting: cloud
hosting_note: ConnectWise operated the affected cloud applications and their connections to Microsoft 365.
title: Cloud Backup application credentials accessed without authorisation
affects:
  connectwise: Cloud Backup (formerly SkyKick) and linked services
  scalepad: Backup Radar collection interrupted while Cloud Backup was unavailable
integration_only: [scalepad]
checked: 2026-12-30
sources:
  - label: ScalePad on access to Cloud Backup data
    url: https://status.scalepad.com/incidents/9jx5lptw74nk
  - label: Huntress on observed Microsoft 365 activity
    url: https://www.huntress.com/blog/vendor-credential-enables-unauthorized-access
  - label: Todyl investigation of application access
    url: https://www.todyl.com/blog/investigation-unauthorized-access-through-the-connectwise-cloud-backup-microsoft-365-app
  - label: ConnectWise updates, 16 October to 19 November 2026
    url: https://www.connectwise.com/company/trust/advisories
---

ConnectWise suspended services after detecting unauthorised access to application identities. It found no sign of compromise of stored backup archives. The company could not independently determine the impact on each live Microsoft 365 tenant. It reported service restoration on 19 November and said partners still needed to reauthorise connections.
