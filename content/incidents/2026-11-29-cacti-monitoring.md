---
date: 2026-11-29
date_basis: notice
kind: exploitation
status: reported
severity: high
hosting: self-hosted
hosting_note: The reported exposure depends on how operators configure the Cacti server.
severity_reason: Researchers reported exploitation of a flaw that placed monitoring server execution under attacker control. They did not quantify affected organisations.
title: Researchers report attacks on Cacti monitoring servers
affects:
  cacti: Cacti Core 1.2.31 with guest access enabled
checked: 2026-12-30
sources:
  - label: watchTowr update on observed exploitation
    url: https://watchtowr.com/intelligence/4http2root-cacti-zero-day-faq/
  - label: Cacti maintainers’ November advisory
    url: https://github.com/Cacti/cacti/security/advisories/GHSA-5x85-g4vc-gq53
  - label: Separate December advisory from Cacti
    url: https://github.com/Cacti/cacti/security/advisories/GHSA-qpc4-4j9q-wc9g
---

On 29 November watchTowr reported attacks involving guest access to Cacti. The maintainers separately published a December advisory covering certain web server configurations. That later advisory alone does not establish a second attack.
