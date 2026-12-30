---
date: 2026-12-18
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: ZeroTier distinguished its hosted controllers from customer-run controllers and the separately managed root servers.
severity_reason: The company confirmed access to internal systems and databases. Access to the controller keys remains unproven.
title: ZeroTier reports intrusion and possible access to hosted controller keys
affects:
  zerotier: ZeroTier internal systems and provider-hosted controllers
checked: 2026-12-30
sources:
  - label: ZeroTier incident update and controller FAQ
    url: https://status.zerotier.com/posts/details/PEAUZTB
  - label: Brandefense coverage of the remaining uncertainty
    url: https://brandefense.io/security-news/zerotier-controller-key-exposure-risk/
---

ZeroTier placed the intrusion between 18 and 22 December. It changed credentials, replaced servers and advised customers about rebuilding networks that rely on its hosted controllers. Its investigation could not establish whether an intruder read the controller keys. Customers holding their own controller keys were outside that exposure.
