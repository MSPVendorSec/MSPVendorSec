---
selection: incident
entity: Ringotel
primary_use: Softphones and communications for service providers
since: 2017
base: Cork, Ireland (company listing)
age_basis: The founding year, company size range and location come from Ringotel’s public company profile.
staff:
  size: 11–50
  basis: Company listing, checked Dec 2026
  source: https://ie.linkedin.com/company/ringotel
checked: 2026-12-30
company_sources:
  - label: Ringotel public company profile
    url: https://ie.linkedin.com/company/ringotel
  - label: Ringotel for communications providers
    url: https://www.ringotel.com/
hosting_note: Ringotel offers its hosted service and a server installed in a provider or customer environment.
  The customer’s PBX and upstream messaging service may operate separately.
hosting_sources:
  - label: Voice and messaging
    url: https://www.ringotel.com/
  - label: Provisioning
    url: https://www.ringotel.com/features
  - label: Private deployment
    url: https://www.ringotel.com/pricing
products:
  - area: Voice and messaging
    names:
      - Ringotel mobile softphone
      - Ringotel desktop softphone
    hosting: both
    source: https://www.ringotel.com/
  - area: Provisioning
    names:
      - Ringotel provisioning portal
      - Provisioning API
    hosting: cloud
    source: https://www.ringotel.com/features
  - area: Private deployment
    names:
      - Ringotel on-premise server
    hosting: self-hosted
    source: https://www.ringotel.com/pricing
incident_review:
  checked: 2026-12-30
  note: The provider reported possible exposure of account or session information. It reported restored regional
    service before it described the security concern. That sequence is material to customers deciding whether
    to rotate credentials.
  sources:
    - label: Ringotel outage and security status updates
      url: https://ringotelshell.statuspage.io/incidents/yy3z2qxl1zpc
---

A provider can supply a branded calling client over a third-party phone system. Keep the PBX, application accounts and credentials used for SMS or CRM integrations in the recovery plan.
