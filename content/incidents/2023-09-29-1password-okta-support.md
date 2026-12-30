---
date: 2023-09-29
date_basis: event
kind: third-party
status: confirmed
severity: medium
hosting: cloud
hosting_note: The affected system was a hosted workforce identity tenant.
severity_reason: A third party accessed the staff identity service. Investigators found no compromise of
  sensitive systems or user data.
title: 1Password stops suspicious activity in its workforce Okta tenant
affects:
  1password: Workforce access to employee applications through Okta
checked: 2026-12-30
sources:
  - label: 1Password incident report, 23 Oct 2023, updated 25 Oct
    url: https://1password.com/blog/okta-incident
---

1Password interrupted the activity on 29 September. It traced the access to the Okta support incident in October and amended its account when Okta provided additional logs.
