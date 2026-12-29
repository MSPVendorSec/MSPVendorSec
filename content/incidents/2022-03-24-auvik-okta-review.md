---
date: 2022-03-24
date_basis: notice
kind: third-party
status: reported
severity: low
severity_reason: The possible connection concerned an isolated internal instance. Auvik identified
  no affected customer accounts or data.
hosting: cloud
hosting_note: The investigation concerned a supplier-hosted Okta instance used internally by Auvik.
title: Auvik reviews a possible link to an Okta support incident
affects:
  auvik: Okta · one internal Auvik instance, separate from customer accounts
checked: 2026-12-29
sources:
  - label: Auvik updates archived by IsDown
    url: https://isdown.app/status/auvik-networks/incidents/110288-okta-s-investigation-of-lapsus-update
  - label: Okta’s final investigation
    url: https://www.okta.com/blog/company-and-culture/okta-concludes-its-investigation-into-the-january-2022-compromise/
---

Okta told Auvik that a support provider involved in its January incident might have serviced one internal Auvik instance. Auvik found no sign of malicious activity in its logs. It said the relevant systems could not reach customer data and it had found no compromised employee accounts.
