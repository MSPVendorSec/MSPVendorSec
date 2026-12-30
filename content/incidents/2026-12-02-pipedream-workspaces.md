---
date: 2026-12-02
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: The development environment and customer workspaces were part of Pipedream’s service.
severity_reason: An intruder copied customer keys and used access to call connected services. The platform suspended operations during remediation.
title: Pipedream discloses access to workspaces and theft of API keys
affects:
  pipedream: Development systems, hosted workspaces and Connect credentials
  viktor: Dependent automations interrupted during Pipedream suspension
integration_only: [viktor]
checked: 2026-12-30
sources:
  - label: Pipedream incident updates and recovery timeline
    url: https://status.pipedream.com/incidents/b0z0nrj3gdk9
  - label: Viktor status report on the dependent integrations
    url: https://status.getviktor.com/incident/1145632
---

Pipedream traced access to its development environment on 2 December and to some workspaces the next day. It removed the access, revoked user keys and Connect client secrets, and restored Connect separately from Workflows. Viktor reported unavailable integrations and said Pipedream found no impact from the stolen keys on Viktor accounts.
