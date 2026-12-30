---
selection: incident
entity: Dicker Data Limited
primary_use: Technology distribution and Microsoft CSP services
since: 1978
base: Kurnell, New South Wales, Australia
age_basis: Dicker Data dates the business to July 1978. Its group size includes operations beyond the
  Microsoft partner service.
staff:
  size: "995"
  basis: Group, 30 Jun 2026, Stock Analysis
  source: https://stockanalysis.com/quote/asx/DDR/employees/
checked: 2026-12-30
company_sources:
  - label: Dicker Data history and Kurnell headquarters
    url: https://www.dickerdata.com.au/about-us
  - label: Dicker Data ASX disclosure, 22 Dec 2026
    url: https://announcements.asx.com.au/asxpdf/20261222/pdf/0784ynx0g318wc.pdf
hosting_note: Dicker Data runs the partner portals. Microsoft operates the cloud tenants. Delegated rights let
  the distributor act in a tenant without hosting the customer’s workloads.
hosting_sources:
  - label: Partner ordering
    url: https://www.dickerdata.com.au/partner-portal
  - label: Subscription administration
    url: https://www.dickerdata.com.au/hubfs/Cloud%20Portal%20Handbook%20Aug%202025.pdf#page=21
products:
  - area: Partner ordering
    names:
      - Dicker Data Partner Portal
    hosting: cloud
    source: https://www.dickerdata.com.au/partner-portal
  - area: Subscription administration
    names:
      - Dicker Data Cloud Portal
      - Microsoft Cloud Solution Provider services
    hosting: cloud
    source: https://www.dickerdata.com.au/hubfs/Cloud%20Portal%20Handbook%20Aug%202025.pdf#page=21
incident_review:
  checked: 2026-12-30
  note: The first statement counted targets. The ASX notice identified actual tenant access. The later partner
    update described changes to delegated permissions and Azure support arrangements.
  sources:
    - label: Dicker Data incident update and partner instructions
      url: https://www.dickerdata.com.au/blog/cyber-security-incident-update
---

Review the distributor relationship alongside the reseller’s own access to each tenant. A client can depend on Dicker Data through a reseller without ever signing in to its partner portal.
