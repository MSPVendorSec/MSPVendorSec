---
selection: incident
entity: Freshworks Inc.
primary_use: Customer support, service management and CRM
since: 2010
base: San Mateo, California, US
age_basis: Freshworks dates incorporation to 2010. The Freshdesk service and Freshworks group do not have
  identical incident boundaries.
staff:
  size: ≈4,500
  basis: Full-time employees, 31 Dec 2025
  source: https://www.sec.gov/Archives/edgar/data/1544522/000154452226000036/frsh-20251231.htm
checked: 2026-12-30
company_sources:
  - label: Freshworks investor FAQ
    url: https://ir.freshworks.com/resources/investor-faqs/default.aspx
  - label: Freshworks annual filing, FY2025
    url: https://www.sec.gov/Archives/edgar/data/1544522/000154452226000036/frsh-20251231.htm
hosting_note: Freshworks operates the hosted applications. The MSP controls its agents, automation rules,
  connected applications and data sent into each service.
hosting_sources:
  - label: Customer support
    url: https://www.freshworks.com/products/what-is-freshdesk/
  - label: IT service management
    url: https://www.freshworks.com/freshservice/msp/
  - label: Customer relationships
    url: https://www.freshworks.com/products/what-is-freshsales/
products:
  - area: Customer support
    names:
      - Freshdesk
    hosting: cloud
    source: https://www.freshworks.com/products/what-is-freshdesk/
  - area: IT service management
    names:
      - Freshservice for MSPs
    hosting: cloud
    source: https://www.freshworks.com/freshservice/msp/
  - area: Customer relationships
    names:
      - Freshsales
    hosting: cloud
    source: https://www.freshworks.com/products/what-is-freshsales/
incident_review:
  checked: 2026-12-30
  note: Freshworks confirmed database queries in Freshdesk. The public FAQ explains a limit in query logging
    that prevents a precise inventory of the records returned. Other Freshworks products need separate
    evidence.
  sources:
    - label: Freshworks public Freshdesk incident FAQ
      url: https://support.freshdesk.com/support/solutions/articles/50000014592-freshdesk-security-notification-faq
---

An MSP can run ticket routing, client correspondence and automated actions from the same help desk. Track which systems consume each integration key so a reset does not silently interrupt support.
