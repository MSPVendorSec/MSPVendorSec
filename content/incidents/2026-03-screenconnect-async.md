---
date: 2026-03
date_basis: event
kind: misuse
status: reported
severity: high
severity_reason: Analysts traced unauthorised remote access and malware delivery to altered software
  installers across different customer environments.
hosting: not-applicable
hosting_note: The incidents concerned users’ computers and imitation download sites.
title: Fake software installers distribute ScreenConnect and a remote access trojan
affects:
  connectwise: ScreenConnect client distributed with altered installers
checked: 2026-12-29
sources:
  - label: NCC Group investigation of the AsyncRAT campaign
    url: https://www.nccgroup.com/research/asyncing-feeling-when-your-download-comes-with-something-extra/
---

In March, NCC Group investigated alerts from multiple customers and linked them to a campaign dating back to 2025. Imitation software sites distributed installers containing ScreenConnect. The intruders used it for remote access and delivery of AsyncRAT.
