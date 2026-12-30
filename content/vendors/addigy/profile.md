---
entity: Addigy, Inc.
primary_use: Apple device management
since: 2014
base: Brandon, Florida, US
age_basis: Company facts give 2014 and Brandon. The LinkedIn listing has an earlier date and a
  different Florida office.
staff:
  size: 51–200
  basis: LinkedIn size range
  source: https://www.linkedin.com/company/addigy-technology
checked: 2026-12-29
company_sources:
  - label: Addigy company facts
    url: https://addigy.com/addigy-company-facts/
  - label: Company listing
    url: https://www.linkedin.com/company/addigy-technology
  - label: MSP offering
    url: https://addigy.com/product/managed-service-providers-msp-rmm-software/
hosting_note: Addigy runs the multi-tenant management service. Enrolled Apple devices and their
  local agents use that service.
hosting_sources:
  - label: Addigy platform description
    url: https://addigy.com/addigy-company-facts/
products:
  - area: Device management
    source: https://addigy.com/resources/feature-sheet/
    names:
      - Addigy MDM
      - Intelligence Suite
      - Security Suite
    hosting: cloud
  - area: MSP operations
    source: https://addigy.com/product/managed-service-providers-msp-rmm-software/
    names:
      - Apple remote monitoring and management
      - Multi-tenant administration
    hosting: cloud
incident_review:
  checked: 2026-12-30
  note: Addigy paused new registrations while investigating suspicious activity. It said previously enrolled devices remained under management. The extent of account access remains unclear.
  sources:
    - label: Device enrolment investigation
      url: https://status.addigy.com/incidents/bmlsw0sbwjfr
    - label: Security at Addigy
      url: https://addigy.com/security/
    - label: Incident history
      url: https://status.addigy.com/history
---

Addigy lets an MSP manage Apple devices for several clients from one console. To assess a notice, identify the affected management service, enrolled device types and policies. A problem confined to device enrolment has a different scope from a compromise of the management console.
