---
date: 2026-12-21
date_basis: notice
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Ivanti suspended hosted ITSM environments. The evidence concerns credentials customers entrusted to that service.
severity_reason: Ivanti identified access to a credential store and received reports of misuse in customer environments.
title: Ivanti suspends cloud ITSM after access to integration credentials
affects:
  ivanti: Ivanti IT Service Management cloud and credentials shared with the service
checked: 2026-12-30
sources:
  - label: Ivanti incident response and customer FAQ
    url: https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US
  - label: Microsoft findings on affected application identities
    url: https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/
---

Ivanti took its hosted service offline, disclosed access to a database of customer-supplied credentials and asked customers to replace affected secrets. Microsoft separately described suspicious access to Microsoft 365 through linked applications. The scale of downstream access remains uncertain.
