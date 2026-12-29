---
date: 2026-10-14
date_basis: event
kind: availability
status: confirmed
severity: medium
severity_reason: Some backup jobs were missed during the disruption. The provider found no loss of
  existing backups or unauthorised data access.
hosting: cloud
hosting_note: The disruption affected MSP360’s hosted management and reporting service. Customer
  storage locations varied.
title: Denial-of-service attack disrupts the backup platform
affects:
  msp360: Managed Backup · agent connectivity and reporting
checked: 2026-12-29
sources:
  - label: MSP360 incident 99
    url: https://status.msp360.com/incidents/99
  - label: MSP360 status follow-up
    url: https://status.msp360.com/?start_date=2026-10-18
  - label: Service team’s detailed account
    url: https://www.reddit.com/r/MSP360/comments/1x9y0cd/update_on_the_service_incident_14_to_16_october/
  - label: MSP360 managed backup console
    url: https://get.msp360.com/paid/sbackupgeneral
---

MSP360 reported disruption between 14 and 16 October. Some scheduled backups did not run, and the service delayed status reports. The company said it found no access to, alteration of or loss of stored customer data.
