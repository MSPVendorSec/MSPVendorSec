---
date: 2024-10-10
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The observed attacks involved backup software installed in customer environments.
severity_reason: Attackers used the backup software in intrusions involving ransomware, putting access to
  recovery systems at risk.
title: Ransomware operators exploit Veeam Backup & Replication
affects:
  veeam: Veeam Backup & Replication · CVE-2024-40711
checked: 2026-12-30
sources:
  - label: Veeam security bulletin KB4649, Sep 2024
    url: https://www.veeam.com/kb4649
  - label: BleepingComputer on field observations, 10 Oct 2024
    url: https://www.bleepingcomputer.com/news/security/akira-and-fog-ransomware-now-exploiting-critical-veeam-rce-flaw/
  - label: Sophos response findings on further ransomware activity, 2024
    url: https://www.sophos.com/en-us/blog/veeam-exploit-seen-used-again-with-a-new-ransomware-frag
---

Reporting in October linked attacks against backup infrastructure to a weakness Veeam addressed in September. Sophos later described additional ransomware activity, including an incident in which protection blocked encryption. The notice date refers to the October reporting.
