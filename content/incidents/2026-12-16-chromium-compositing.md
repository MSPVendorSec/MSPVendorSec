---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: medium
hosting: not-applicable
hosting_note: The affected component runs in local browsers.
severity_reason: The listing establishes exploitation of a browser security boundary. It gives no fleet impact or data loss estimate.
title: Earlier Chromium compositing flaw listed as exploited
affects:
  google: Chromium compositing component · CVE-2024-3157
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2024-3157
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2024-3157
  - label: Product security advisory
    url: https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_10.html
---

Google addressed the issue in 2024. CISA subsequently added it to the known exploited list in December 2026. Products that embed Chromium have their own release schedules. The entry does not imply that Google services were compromised.
