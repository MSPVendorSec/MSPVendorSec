---
date: 2026-04-09
date_basis: notice
kind: misuse
status: reported
severity: high
severity_reason: The reported campaign placed remote management of targeted devices under attacker control.
hosting: not-applicable
hosting_note: The campaign distributed a legitimate endpoint agent. It does not identify an affected
  Datto management server.
title: Phishing campaign abuses Datto remote management
affects:
  kaseya: Datto RMM (CentraStage)
checked: 2026-12-29
sources:
  - label: Fortra investigation, 9 April 2026
    url: https://www.fortra.com/blog/fortra-discovers-datto-living-land-binary
  - label: Symantec protection bulletin
    url: https://www.broadcom.com/support/security-center/protection-bulletin/datto-rmm-deployed-via-multi-stage-malspam-chain
---

Fortra reported a phishing campaign that misused a legitimate Datto remote management agent. Symantec also documented a malicious email campaign involving the product. These reports describe activity on recipients’ systems. Neither establishes a breach of Datto infrastructure.
