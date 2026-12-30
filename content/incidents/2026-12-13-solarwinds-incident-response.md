---
date: 2026-12-13
date_basis: notice
kind: vendor
status: investigating
severity: high
hosting: cloud
hosting_note: SolarWinds identified the production environment of this hosted application.
severity_reason: An intruder accessed production infrastructure used for alerting. Revocation and suspended workflows disrupted connected operations.
title: SolarWinds revokes credentials for its Incident Response service
affects:
  solarwinds: SolarWinds Incident Response, formerly Squadcast
checked: 2026-12-30
sources:
  - label: SolarWinds incident notice and recovery actions
    url: https://www.solarwinds.com/trust-center/security-advisories/solarwinds-incident-response-december-2026-security-incident
---

SolarWinds notified customers on 13 December, ended sessions and invalidated API tokens. It temporarily paused workflows and webhooks and required some integrations to be reconnected. The notice concerns Incident Response and supplies no basis for extending the claim to the rest of the portfolio.
