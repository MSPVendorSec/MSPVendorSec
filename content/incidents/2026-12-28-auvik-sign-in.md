---
date: 2026-12-28
date_basis: event
kind: vendor
status: investigating
severity: medium
hosting: cloud
hosting_note: Auvik managed the sign-in flow and changed keys throughout its cloud service.
severity_reason: The redirect disrupted sign-in and the response required replacement keys. Auvik had found no evidence of key use when it announced revocation.
title: Auvik revokes API keys after an unexpected sign-in redirect
affects:
  auvik: Hosted sign-in and user API keys
checked: 2026-12-30
sources:
  - label: Auvik incident updates and restoration notice
    url: https://status.auvik.com/incidents/8b09162lcdh9
---

Auvik traced the redirects to accounts used for demos. It contacted two customers as a precaution. On 29 December it revoked all user API keys, requiring integrations to use new keys. Auvik later confirmed that maintenance had finished and network monitoring had resumed. Its status updates did not establish that an attacker had obtained the keys.
