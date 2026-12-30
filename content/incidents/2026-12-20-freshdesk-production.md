---
date: 2026-12-20
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Freshworks identified production databases in the Freshdesk service.
severity_reason: The intruder queried customer support data that could include sensitive ticket text and account information.
title: Freshworks confirms unauthorised queries against Freshdesk databases
affects:
  freshworks: Freshdesk production databases and customer support records
checked: 2026-12-30
sources:
  - label: Freshworks public Freshdesk incident FAQ
    url: https://support.freshdesk.com/support/solutions/articles/50000014592-freshdesk-security-notification-faq
---

Freshworks detected access on 20 and 21 December. Its investigation established that an intruder queried production records, including ticket information. The company addressed the vulnerability and published guidance on passwords, integration keys and auditing. The affected data varies by account.
