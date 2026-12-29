---
entity: MSP Process
primary_use: Identity verification and service desk communication
since: 2020
base: New Orleans, Louisiana, US
age_basis: The public company profile lists 2020. MSP Process says its founder launched the service in 2021.
checked: 2026-12-29
staff:
  size: 2–10
  source: https://ca.linkedin.com/company/msp-process
  basis: LinkedIn company size band
company_sources:
  - url: https://ca.linkedin.com/company/msp-process
    label: Company background
  - url: https://mspprocess.com/about-us/
    label: Company details
hosting_note: MSP Process runs the application and connects to providers’ service desk tools and selected Microsoft administration relationships.
hosting_sources:
  - url: https://status.mspprocess.com/
    label: Service architecture
  - url: https://mspprocess.com/platform-overview/
    label: Deployment details
products:
  - area: Identity verification
    hosting: cloud
    names:
      - End-user verification
      - Secure data sharing
    source: https://mspprocess.com/plans/
  - area: Support channels
    hosting: cloud
    names:
      - AI Voice
      - Messaging
      - Client portal
    source: https://mspprocess.com/solutions/
  - area: Microsoft Partner Center integration
    hosting: cloud
    names:
      - Password reset
      - MFA reset
      - Contact synchronisation
    source: https://status.mspprocess.com/
  - area: Partner administration
    names:
      - Authenticator
    source: https://status.mspprocess.com/
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The supplier confirmed infrastructure access in November. The review distinguishes direct exposure from precautionary action by partners and from separately documented changes at customer tenants.
  sources:
    - url: https://status.mspprocess.com/
      label: Service incident notice
    - url: https://fieldeffect.com/blog/msp-process-incident
      label: Field Effect analysis
    - url: https://www.thestack.technology/msp-software-firm-hacked-with-customer-entra-environments-now-getting-pwned/
      label: The Stack report
---

MSP Process lets service desks verify the people requesting help and handle communication through phone, chat and messaging. Some features use Microsoft partner permissions to manage client identities.
