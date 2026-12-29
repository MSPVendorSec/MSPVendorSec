---
date: 2026-04
date_basis: event
kind: misuse
status: confirmed
severity: high
hosting: not-applicable
hosting_note: The initial access involved a different remote support product. Atera was among the tools subsequently run on affected systems.
severity_reason: Investigators observed unauthorised remote access in a series of intrusions that reached client networks.
title: Intruders add remote tools after compromising remote support systems
affects:
  atera: Atera remote management agent
checked: 2026-12-29
sources:
  - label: Huntress incident review
    url: https://www.huntress.com/blog/uptick-bomgar-exploitation
---

Huntress investigated attacks on BeyondTrust Remote Support in April. Its analysts observed intruders using additional remote management tools including Atera. The report does not attribute every downstream incident to the Atera agent.
