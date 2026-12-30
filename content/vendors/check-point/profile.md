---
selection: incident
entity: Check Point Software Technologies Ltd.
primary_use: Network gateways and central security management
since: 1993
base: Tel Aviv, Israel
age_basis: The company dates its founding and Israeli incorporation to 1993.
staff:
  size: 7,000+
  basis: Check Point global workforce, FY2025
  source: https://www.checkpoint.com/downloads/company/check-point-modern-slavery-and-forced-labor-statement.pdf
checked: 2026-12-30
company_sources:
  - label: Company history
    url: https://www.checkpoint.com/about-us/
  - label: Check Point FY2025 corporate statement
    url: https://www.checkpoint.com/downloads/company/check-point-modern-slavery-and-forced-labor-statement.pdf
hosting_note: An MSP can run gateway and management appliances or use Check Point’s hosted management tools.
  The service used to manage a gateway and the gateway itself can have different update owners.
hosting_sources:
  - label: Network appliances
    url: https://community.checkpoint.com/t5/General-Topics/ACTION-REQUIRED-Security-Advisory-Three-Vulnerabilities-Fixed-in/td-p/284887
  - label: Hosted management
    url: https://www.checkpoint.com/downloads/products/infinity-portal-datasheet.pdf#page=2
  - label: Mail and collaboration
    url: https://blog.checkpoint.com/product-updates/introducing-check-point-email-security-a-new-name-aligned-with-our-ai-driven-strategy/
products:
  - area: Network appliances
    names:
      - Check Point Security Gateway
      - Gaia management and log servers
    hosting: self-hosted
    source: https://community.checkpoint.com/t5/General-Topics/ACTION-REQUIRED-Security-Advisory-Three-Vulnerabilities-Fixed-in/td-p/284887
  - area: Hosted management
    names:
      - Smart-1 Cloud
      - Infinity Portal
    hosting: cloud
    source: https://www.checkpoint.com/downloads/products/infinity-portal-datasheet.pdf#page=2
  - area: Mail and collaboration
    names:
      - Check Point Email Security (formerly Harmony Email & Collaboration)
    hosting: cloud
    source: https://blog.checkpoint.com/product-updates/introducing-check-point-email-security-a-new-name-aligned-with-our-ai-driven-strategy/
incident_review:
  checked: 2026-12-30
  note: Check Point reported exploitation of one of the three issues in its November notice. The 2024 campaign
    involved remote access on a different set of gateways.
  sources:
    - label: Check Point public community security advisory
      url: https://community.checkpoint.com/t5/General-Topics/ACTION-REQUIRED-Security-Advisory-Three-Vulnerabilities-Fixed-in/td-p/284887
    - label: Check Point VPN response, May and June 2024
      url: https://blog.checkpoint.com/security/enhance-your-vpn-security-posture/
---

A management server may administer several customers even if their traffic passes through separate gateways. Include management, logging and access services in the estate you reconcile against a Check Point notice.
