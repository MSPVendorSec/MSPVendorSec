---
date: 2026-11
date_basis: event
kind: vendor
status: confirmed
severity: high
severity_reason: N-able confirmed exploitation of a hosted server. Mail delivery continued and the
  known compromise was confined to that server.
hosting: cloud
hosting_note: N-able identified a single hosted mail server. The report does not extend to every
  deployment of the filtering software.
title: Mail Assure and SpamExperts management services disrupted
affects:
  n-able: Mail Assure and SpamExperts · CVE-2026-134624
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-134624
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-134624
  - label: N-able update, 22 November 2026
    url: https://www.n-able.com/blog/mail-assure-incident-update
---

N-able reported exploitation on one hosted server. It restored the dashboard and APIs on 21 November. The vendor said message delivery and filtering continued, and its investigation had found no evidence of exploitation beyond that server.
