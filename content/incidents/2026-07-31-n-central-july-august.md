---
date: 2026-07-31
date_basis: event
kind: exploitation
status: confirmed
severity: high
hosting: unknown
hosting_note: N-able updated hosted systems and issued updates for self-hosted ones. The reports do not identify the operator of each compromised server.
severity_reason: Attackers reached infrastructure including a backup server and domain controllers at a customer.
title: N-able detects intrusions through N-central servers
affects:
  n-able: N-central · July and August activity
checked: 2026-12-29
sources:
  - label: N-able investigation and timeline, 10 August
    url: https://www.n-able.com/blog/n-central-security-update-august-10-2026
  - label: N-able first hotfix notice
    url: https://status.n-able.com/2026/08/02/n-central-2026-3-hotfix-1-mitigation-for-cve-2026-18577/
  - label: Sophos investigation of an affected organisation
    url: https://www.sophos.com/en-gb/blog/nable-ncentral-exploitation-results-in-rmm-tool-deployment
---

N-able detected exploitation on 31 July. It addressed CVE-2026-18556 and CVE-2026-18577, then identified a related access path on 6 August. Sophos documented a 3 August intrusion in which the attacker used N-central to install several other remote access tools. N-able said it had contacted affected customers.
