---
date: 2026-11-05
date_basis: event
kind: third-party
status: confirmed
severity: medium
hosting: cloud
hosting_note: The supplier processed AI requests and hosted the affected logs.
severity_reason: Gateway logs could contain ticket text, contact details and conversations. Thread found no abnormal use of its own gateway keys.
title: Supplier incident exposes Thread AI request logs
affects:
  thread: Thread AI features using Palo Alto Networks’ Portkey gateway
checked: 2026-12-29
sources:
  - label: Thread investigation and corrected timeline
    url: https://trust.getthread.com/updates
  - label: Independent incident summary
    url: https://www.phptomotoko.com/security-advisories/thread-portkey-ai-log-exports-20261123/
---

Thread said its supplier confirmed unauthorised access to its Portkey account between 5 and 10 November. Thread replaced its own keys, stopped sending requests through Portkey and made affected log files available to partners. It said partner integration credentials were outside this incident.
