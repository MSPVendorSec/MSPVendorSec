---
entity: CyberDrain B.V.
primary_use: Microsoft 365 administration
since: 2022
base: Rotterdam, Netherlands
age_basis: CyberDrain lists 2022 for the company on LinkedIn. Its history starts in 2005 and the
  CIPP project began in 2021.
staff:
  size: 2–10
  basis: LinkedIn size range
  source: https://www.linkedin.com/company/cyberdrain
checked: 2026-12-29
company_sources:
  - label: CyberDrain history
    url: https://www.cyberdrain.com/about/
  - label: Company details
    url: https://www.linkedin.com/company/cyberdrain
  - label: CIPP origins
    url: https://docs.cipp.app/
  - label: Founder interview
    url: https://www.techpartner.news/video/cyberdrains-kelvin-tegelaar-on-how-spite-driven-development-helped-create-a-msp-tool-622341
hosting_note: Both options use Azure. A self-hosted instance runs in the MSP’s subscription.
  CyberDrain manages the hosted option. The portal and API follow the deployment of the instance.
hosting_sources:
  - label: CIPP hosting options
    url: https://www.cyberdrain.com/products/cipp/facts/
  - label: CIPP components
    url: https://docs.cipp.app/
products:
  - area: Portal and API
    source: https://docs.cipp.app/
    names:
      - CyberDrain Improved Partner Portal (CIPP)
      - CIPP UI
      - CIPP-API
    hosting: both
  - area: Tenant operations
    source: https://www.cyberdrain.com/products/cipp/
    names:
      - Standards
      - Conditional Access deployment
      - User offboarding
    hosting: both
  - area: MSP-managed installation
    names:
      - Self-hosted CIPP
    source: https://cyberdrain.com/products/cipp/facts/
    hosting: self-hosted
  - area: Hosted service
    names:
      - CyberDrain-hosted CIPP
    source: https://cyberdrain.com/products/cipp/facts/
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The project publishes separate security information for the portal and its API. Huntress
    identified a precaution involving CIPP secrets stored in Rewst Classic. Its notice did not
    identify a CIPP vulnerability or compromise. The reviewed patch notices provided no evidence
    of exploitation.
  sources:
    - label: Huntress on CIPP application secrets in Rewst Classic
      url: https://support.huntress.io/hc/en-us/articles/59000591191571-2026-December-Rewst-Vulnerability
    - label: CIPP security policy
      url: https://docs.cipp.app/security/cipp-security-and-compliance/security-policy
    - label: Portal advisories
      url: https://github.com/KelvinTegelaar/CIPP/security
    - label: API advisories
      url: https://github.com/KelvinTegelaar/CIPP-API/security
    - label: Release history
      url: https://github.com/KelvinTegelaar/CIPP/releases
---

An MSP can use CIPP to manage users, licences and security settings across Microsoft 365 tenants. **Check who hosts the instance.** An API update and a portal update can have different release dates, and self-hosted teams control when they deploy each one.
