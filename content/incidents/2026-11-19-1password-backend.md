---
date: 2026-11-19
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: The malicious release ran on a 1Password backend service.
severity_reason: Unauthorised code reached production and an intruder obtained account information. The final review excluded encrypted vault theft.
title: 1Password rolls back a compromised service after account data is copied
affects:
  1password: 1Password.com backend service and a subset of account records
checked: 2026-12-30
sources:
  - label: 1Password root cause and remediation report
    url: https://1password.com/blog/security-incident-root-cause-remediation-nov-2026
  - label: 1Password initial public notice
    url: https://1password.com/blog/update-on-nov-2026-security-incident
---

1Password traced the incident to a fraudulent job interview, stolen development access and a malicious software release on 19 November. It rolled the deployment back after 24 minutes. Its investigation distinguished exposed account metadata from vault contents and described changes to release controls.
