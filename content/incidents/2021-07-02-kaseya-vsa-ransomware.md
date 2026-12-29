---
date: 2021-07-02
date_basis: event
kind: exploitation
status: confirmed
severity: critical
severity_reason: Compromised management servers distributed ransomware to many downstream businesses.
hosting: self-hosted
hosting_note: Kaseya confirmed that every directly compromised customer used on-premises VSA. It
  paused SaaS as a precaution.
title: VSA ransomware reaches downstream businesses
affects:
  kaseya: VSA · on-premises servers
checked: 2026-12-29
sources:
  - label: Kaseya incident overview
    url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403584098961-Incident-Overview-Technical-Details
  - label: Kaseya public update
    url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021
---

Kaseya reported fewer than **60 directly compromised customers** and fewer than **1,500 downstream businesses** affected. Kaseya shut down its hosted service as a precaution and reported no evidence of compromise among VSA SaaS customers.
