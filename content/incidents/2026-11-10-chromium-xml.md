---
date: 2026-11-10
date_basis: notice
kind: exploitation
status: confirmed
severity: medium
hosting: not-applicable
hosting_note: The affected component runs in a browser on a user device.
severity_reason: Exploitation affected code execution inside the browser sandbox. The cited finding alone does not establish escape from that boundary.
title: Browser attacks use a Chromium XML processing flaw
affects:
  google: Chromium XML component · CVE-2026-125350
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-125350
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-125350
  - label: Product security advisory
    url: https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html
---

Google published an update for desktop Chrome and CISA recorded exploitation in November. The underlying component is shared across Chromium-based browsers. Use each product’s own advisory to determine its release dates and coverage.
