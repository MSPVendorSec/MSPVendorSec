---
selection: incident
entity: Google LLC (Alphabet Inc.)
primary_use: Managed browsers, collaboration and cloud infrastructure
since: 1998
base: Mountain View, California, US
age_basis: Google dates the business to 1998. Alphabet is the parent. Its consolidated employee count covers
  businesses beyond Google.
staff:
  size: 190,820 group-wide
  basis: Alphabet, 31 Dec 2025
  source: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm
checked: 2026-12-30
company_sources:
  - label: Google company history and head office
    url: https://about.google/company-info/our-story/?hl=en-US
  - label: Alphabet group scope, 2025 filing
    url: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm
hosting_note: Google runs Workspace and the browser management service. Chrome runs on user devices, which may
  receive updates at different times. The software provider of each Chromium-based browser controls its
  release.
hosting_sources:
  - label: Browser and credentials
    url: https://www.google.com/chrome/features/password-manager/
  - label: Browser administration
    url: https://chromeenterprise.google/products/chrome-enterprise-core/
  - label: Collaboration
    url: https://workspace.google.com/business/?hl=en
  - label: Cloud infrastructure
    url: https://cloud.google.com/products/compute?hl=en
products:
  - area: Browser and credentials
    names:
      - Google Chrome
      - Google Password Manager (Chrome Password Manager)
    hosting: not-applicable
    source: https://www.google.com/chrome/features/password-manager/
  - area: Browser administration
    names:
      - Chrome Enterprise Core
    hosting: cloud
    source: https://chromeenterprise.google/products/chrome-enterprise-core/
  - area: Collaboration
    names:
      - Google Workspace
      - Gmail
      - Google Drive
      - Google Meet
    hosting: cloud
    source: https://workspace.google.com/business/?hl=en
  - area: Cloud infrastructure
    names:
      - Google Cloud Compute Engine
    hosting: cloud
    source: https://cloud.google.com/products/compute?hl=en
incident_review:
  checked: 2026-12-30
  note: The Chrome entries identify exploitation of code in endpoint software. The separate CRM incident
    concerned business contacts in one of Google’s own corporate applications.
  sources:
    - label: Google Threat Intelligence Group, August 2025 update
      url: https://cloud.google.com/blog/topics/threat-intelligence/voice-phishing-data-extortion
    - label: Chrome desktop update, 10 Apr 2024
      url: https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_10.html
    - label: Chrome desktop update, 9 Nov 2026
      url: https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html
---

Separate browser fleet management from hosted business services. An MSP needs to know which browser build each client actually runs and whether an alert concerns a Google service or a business tool used by Google itself.
