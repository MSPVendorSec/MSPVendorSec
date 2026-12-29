---
date: 2021-10-28
date_basis: notice
kind: exposure
status: confirmed
severity: medium
hosting: cloud
hosting_note: The disclosure occurred in the response from a hosted customer survey.
severity_reason: Investigators saw credentials that could allow privileged access. They reported no indication of malicious use.
title: CrewHu survey response reveals integration credentials
affects:
  crewhu: Hosted feedback survey and PSA connection details
checked: 2026-12-29
sources:
  - label: Huntress investigation
    url: https://www.huntress.com/blog/vulnerabilities-and-information-disclosure-in-msp-survey-software
  - label: Huntress publication index
    url: https://www.huntress.com/all-blog-posts?author=john-hammond&categories=MSP+Playbook
---

Huntress found that a CrewHu survey returned sensitive connection information to a respondent. CrewHu masked the exposed information within two hours of notification. Huntress and CrewHu recommended replacing affected credentials.
