---
date: 2024-05
date_basis: notice
kind: misuse
status: confirmed
severity: high
hosting: not-applicable
hosting_note: The campaign installed remote agents on targets’ devices. The supplier excluded a compromise of its service.
severity_reason: The campaign used deceptive messages and a legitimate agent to gain remote access to targeted computers.
title: Phishing campaign conceals a remote access installer in a game
affects:
  superops: SuperOps remote management agent
checked: 2026-12-29
sources:
  - label: CERT-EU threat report
    url: https://cert.europa.eu/publications/threat-intelligence/cb24-06/pdf#page=3
  - label: SuperOps response
    url: https://superops.com/blog/superops-official-response-phishing-reports
  - label: BleepingComputer coverage
    url: https://www.bleepingcomputer.com/news/security/hackers-phish-finance-orgs-using-trojanized-minesweeper-clone/
---

CERT-EU described a phishing campaign targeting financial organisations. A modified Minesweeper clone concealed code that installed SuperOps. The company said its platform, agent software and existing customer data remained secure.
