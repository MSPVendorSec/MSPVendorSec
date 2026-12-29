---
entity: Simplesat
primary_use: Service desk feedback
since: 2016
base: Seattle, Washington, US
age_basis: The founding year refers to Simplesat.
checked: 2026-12-29
staff:
  size: 11–50
  source: https://www.linkedin.com/company/simplesat
  basis: LinkedIn company size band
company_sources:
  - url: https://www.linkedin.com/company/simplesat
    label: Company background
  - url: https://trust.simplesat.io/
    label: Company details
hosting_note: Simplesat hosts workspace data and integration services on AWS in Ireland.
hosting_sources:
  - url: https://help.simplesat.io/en/articles/3477488-security-privacy
    label: Service architecture
  - url: https://help.simplesat.io/en/articles/17732277-integration-security-permissions-and-data-flow
    label: Deployment details
products:
  - area: Satisfaction surveys
    hosting: cloud
    names:
      - CSAT
      - NPS
      - Customer Effort Score
      - Five-star surveys
    source: https://www.simplesat.io/pricing
  - area: Analysis
    hosting: cloud
    names:
      - Dashboards and reports
    source: https://www.simplesat.io/pricing
incident_review:
  checked: 2026-12-29
  note: The December incident appears in partner notices from CloudRadial and Kaseya. Their findings differ in scope. Confirmed access to feedback in one integration does not establish that others were used.
  sources:
    - url: https://status.cloudradial.com/incident/1168584
      label: CloudRadial notice
    - url: https://incidents.fru.dev/incidents/kaseya-hlbswyp3b0b9
      label: Archived Kaseya notice
    - url: https://trust.simplesat.io/
      label: Trust centre
---

Simplesat collects feedback from service desk users and links survey results to client records and support tickets. Providers can track changes in customer satisfaction over time.
