---
date: 2026-12-23
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: The affected systems included Zomentum’s development and hosted application services.
severity_reason: The published incident account describes exposure of internal and customer secrets. The company required replacement credentials for affected integrations.
title: Zomentum contains unauthorised activity and requests new API keys
affects:
  zomentum: Zomentum accounts and integration keys
checked: 2026-12-29
sources:
  - label: Zomentum incident notice
    url: https://status.zomentum.com/incidents/hcbr8481qblb
  - label: Archived status and incident findings
    url: https://pingoru.io/providers/zomentum/outage-history
---

Zomentum observed unusual activity in a limited set of accounts. The archived incident report describes exposure of configuration and customer secrets. The company said it contained the activity on 23 December, notified affected users and asked them to reconnect integrations using new keys.
