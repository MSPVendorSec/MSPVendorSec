---
selection: incident
entity: SolarWinds Corporation
primary_use: Infrastructure monitoring and on-call response
since: 1999
base: Austin, Texas, US
age_basis: SolarWinds dates its business to 1999. The former SolarWinds MSP business is now N-able.
staff:
  size: 2,107
  basis: Worldwide at 31 Dec 2024
  source: https://www.sec.gov/Archives/edgar/data/1739942/000173994225000013/swi-20241231.htm
checked: 2026-12-30
company_sources:
  - label: SolarWinds company history
    url: https://www.solarwinds.com/company
  - label: SolarWinds corporate offices
    url: https://www.solarwinds.com/company/contact-us
  - label: N-able annual filing on the spin-off
    url: https://www.sec.gov/Archives/edgar/data/1834488/000183448822000040/nabl-20211231.htm
hosting_note: MSPs operate local monitoring servers or use the hosted observability service. SolarWinds
  operates Incident Response, formerly Squadcast.
hosting_sources:
  - label: Monitoring
    url: https://www.solarwinds.com/company/newsroom/press-releases/solarwinds-acquires-squadcast-unifying-observability-and-incident-response
  - label: Infrastructure
    url: https://www.solarwinds.com/blog/solarwinds-update-on-security-vulnerability
  - label: On-call management
    url: https://www.solarwinds.com/trust-center/security-advisories/solarwinds-incident-response-december-2026-security-incident
products:
  - area: Monitoring
    names:
      - SolarWinds Observability Self-Hosted
      - SolarWinds Observability SaaS
    hosting: both
    source: https://www.solarwinds.com/company/newsroom/press-releases/solarwinds-acquires-squadcast-unifying-observability-and-incident-response
  - area: Infrastructure
    names:
      - Orion Platform
    hosting: self-hosted
    source: https://www.solarwinds.com/blog/solarwinds-update-on-security-vulnerability
  - area: On-call management
    names:
      - SolarWinds Incident Response (formerly Squadcast)
    hosting: cloud
    source: https://www.solarwinds.com/trust-center/security-advisories/solarwinds-incident-response-december-2026-security-incident
incident_review:
  checked: 2026-12-30
  note: The Orion build compromise and the hosted Incident Response investigation have different product
    boundaries. N-able’s filing describes the impact on the former MSP business.
  sources:
    - label: SolarWinds incident notice and recovery actions
      url: https://www.solarwinds.com/trust-center/security-advisories/solarwinds-incident-response-december-2026-security-incident
    - label: SolarWinds Orion update, 17 Dec 2020
      url: https://www.solarwinds.com/blog/solarwinds-update-on-security-vulnerability
---

An MSP may rely on the same supplier to detect a network fault and page the engineer who can fix it. Inventory the update path for each monitoring server and the integrations that carry its alerts.
