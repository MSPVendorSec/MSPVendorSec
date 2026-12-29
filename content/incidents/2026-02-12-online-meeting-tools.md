---
date: 2026-02-12
date_basis: notice
kind: misuse
status: reported
severity: low
hosting: not-applicable
hosting_note: The campaign targeted users’ devices. The report did not identify a breach of the management services.
severity_reason: Researchers identified the installers used in the campaign. They did not give a count of successfully controlled devices or confirmed losses.
title: Fake video conferences distribute remote management agents
affects:
  connectwise: ScreenConnect · imitation conferencing software
  kaseya: Datto RMM · agent distributed in the same group of campaigns
checked: 2026-12-29
sources:
  - label: Netskope Threat Labs meeting invitation research
    url: https://threatlabs.netskope.com/blog/2026/02/attackers-weaponize-signed-rmm-tools-via-zoom-meet-teams-lures
---

Netskope Threat Labs analysed several related campaigns that imitated Zoom, Google Meet and Microsoft Teams invitations. The purported updates delivered remote management software, including Datto RMM and ScreenConnect. The products appeared as alternatives within the campaigns.
