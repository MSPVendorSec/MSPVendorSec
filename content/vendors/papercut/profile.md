---
entity: PaperCut Software Pty Ltd
primary_use: Print management
staff:
  size: "261"
  basis: Built In estimate
  source: https://builtin.com/company/papercut-software
since: 1998
base: Melbourne, Australia
age_basis: PaperCut traces its start to a school printing project in Melbourne in 1998.
checked: 2026-12-29
company_sources:
  - label: PaperCut history
    url: https://www.papercut.com/blog/insights/sustainability/history-of-sustainability-at-papercut/
  - label: Australian office
    url: https://www.papercut.com/contact/
  - label: MSP programme
    url: https://www.papercut.com/msp/
  - label: Company and staff estimate
    url: https://builtin.com/company/papercut-software
hosting_note: Customers or their providers run the NG and MF application servers, even in a private
  cloud. PaperCut hosts Hive and Pocket. Check the product name before applying a server advisory.
hosting_sources:
  - label: Product and hosting comparison
    url: https://www.papercut.com/products/
  - label: MSP programme for Pocket
    url: https://www.papercut.com/msp/
  - label: Grows service and usage data
    url: https://www.papercut.com/kb/Main/PaperCutGrowsFAQ/
  - label: Mobility Print and Print Deploy
    url: https://www.papercut.com/help/manuals/mobility-print/overview/what-product-to-use-when/
products:
  - area: Print, copy and scan management
    names:
      - PaperCut NG
      - PaperCut MF
    hosting: self-hosted
    source: https://www.papercut.com/products/
  - area: Cloud print management
    names:
      - PaperCut Pocket
      - PaperCut Hive
    hosting: cloud
    source: https://www.papercut.com/products/
  - area: Printer access and queue deployment
    names:
      - Mobility Print
      - Print Deploy
    hosting: self-hosted
    source: https://www.papercut.com/help/manuals/mobility-print/overview/what-product-to-use-when/
  - area: Print room orders for MF
    names:
      - PaperCut Job Ticketing
    hosting: self-hosted
    source: https://www.papercut.com/help/manuals/job-ticketing/release-notes/
  - area: Local print activity
    names:
      - PaperCut Print Logger
    hosting: self-hosted
    source: https://www.papercut.com/products/free-software/print-logger/
  - area: Digital document versions
    names:
      - QRdoc
    hosting: cloud
    source: https://qrdoc.io/
  - area: Sustainability reporting for MF and Hive
    names:
      - PaperCut Grows
    hosting: cloud
    source: https://www.papercut.com/kb/Main/PaperCutGrowsFAQ/
  - area: Print analytics, retired 31 January 2026
    names:
      - PaperCut Views
    hosting: cloud
    source: https://www.papercut.com/kb/Main/papercut-views-end-of-life/
incident_review:
  checked: 2026-12-29
  note: The reports concern NG and MF servers run by customers or their providers. The
    24 December warning and 29 December fixes describe one campaign. The 10 December bulletin
    concerns different issues. PaperCut reported no known exploitation of those earlier issues
    at the time. No evidence reviewed here establishes a breach of PaperCut's corporate systems.
  sources:
    - label: Security history
      url: https://www.papercut.com/kb/Main/security-vulnerability-log/
    - label: Earlier 10 December bulletin
      url: https://www.papercut.com/kb/Main/security-bulletin-dec-2026/
    - label: 29 December response and indicators
      url: https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/
    - label: Service incident history
      url: https://status.papercut.com/history
---

MSPs use **PaperCut Pocket** to manage printing across client organisations. A client may also run **PaperCut NG or MF** on its own infrastructure. Identify each installation and who manages it so the right team receives and acts on security notices.
