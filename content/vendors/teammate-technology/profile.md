---
selection: incident
entity: TeamMate Technology
primary_use: Microsoft Teams voice integration and provisioning
since: 2019
base: St Petersburg, Florida, US
age_basis: The company’s public profile gives 2019 as the founding year. Its product history dates the SIP
  Trunk Connector to 2021.
staff:
  size: 11–50
  basis: Public company profile, checked 30 Dec 2026
  source: https://www.linkedin.com/company/teammatetechnology
checked: 2026-12-30
company_sources:
  - label: TeamMate Technology company profile
    url: https://www.linkedin.com/company/teammatetechnology
  - label: TeamMate product history
    url: https://teammatetechnology.com/about-us/
hosting_note: TeamMate runs its PBX Connector in Azure. A service provider manages customer provisioning and
  connects the customer’s phone system to Teams.
hosting_sources:
  - label: Voice integration
    url: https://teammatetechnology.com/pbx-connector/
  - label: Provisioning
    url: https://status.connecttoteams.com/incidents/1p1qjgcr5z5p
products:
  - area: Voice integration
    names:
      - TeamMate PBX Connector
    hosting: cloud
    source: https://teammatetechnology.com/pbx-connector/
  - area: Provisioning
    names:
      - ConnecttoTeams API
      - Service and enterprise portals
    hosting: cloud
    source: https://status.connecttoteams.com/incidents/1p1qjgcr5z5p
incident_review:
  checked: 2026-12-30
  note: TeamMate confirmed access to a file holding system credentials. It found no evidence that those
    credentials had been used at the time of its restoration notice.
  sources:
    - label: TeamMate public timeline for the API and portals
      url: https://status.connecttoteams.com/incidents/1p1qjgcr5z5p
---

A provider can lose the ability to add or change users while existing calls continue. Track access to the provisioning service separately from phone and messaging availability.
