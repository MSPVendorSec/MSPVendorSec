---
date: 2021-11-17
date_basis: notice
kind: vendor
status: confirmed
severity: low
hosting: cloud
hosting_note: Huntress ran the test environment in a separate AWS network.
severity_reason: Access was confined to testing. Huntress found no customer data or production systems were accessed.
title: Huntress reports unauthorised access to a test environment
affects:
  huntress: Quality assurance and product testing environment
checked: 2026-12-29
sources:
  - label: Huntress investigation
    url: https://www.huntress.com/blog/investigating-unauthorized-access-huntress-qa-environment-incident
---

Huntress investigated unauthorised access to its quality assurance environment. The company said separate accounts and network controls kept the activity away from its production service.
