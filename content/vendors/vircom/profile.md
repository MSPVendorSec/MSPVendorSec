---
entity: Vircom
primary_use: Managed email protection
since: 1994
base: Kirkland, Quebec, Canada
age_basis: The founding year refers to Vircom.
checked: 2026-12-29
staff:
  size: 11–50
  source: https://www.linkedin.com/company/vircom-enhanced-email-security-for-msps/
  basis: LinkedIn company size band
company_sources:
  - url: https://www.linkedin.com/company/vircom-enhanced-email-security-for-msps/
    label: Company background
  - url: https://www.vircom.com/about-us/
    label: Company details
hosting_note: The partner services and modusCloud are hosted. Operators can deploy the older modusGate gateway on their own infrastructure.
hosting_sources:
  - url: https://www.vircom.com/modusgate-on-premise-email-security-gateway/
    label: Service architecture
  - url: https://www.vircom.com/email-security-products/
    label: Deployment details
  - url: https://www.vircom.com/blog/vircom-extends-proofpoint-partnership-with-365-total-protection/
    label: Product documentation
products:
  - area: Hosted email security
    hosting: cloud
    names:
      - modusCloud
    source: https://www.vircom.com/email-security-products/
  - area: Managed partner services
    hosting: cloud
    names:
      - Proofpoint Essentials
      - OnDMARC
    source: https://www.vircom.com/msp/
  - area: Self-managed email filtering
    hosting: self-hosted
    names:
      - modusGate
    source: https://www.vircom.com/modusgate-on-premise-email-security-gateway/
incident_review:
  checked: 2026-12-29
  note: The review included Vircom’s hosted mail services and the modusGate gateway. General reports about messaging threats and supplier vulnerabilities were checked for a direct connection to Vircom.
  sources:
    - url: https://support.vircom.com/support/solutions/articles/48000695008
      label: Service and support notices
    - url: https://www.vircom.com/eula/
      label: Service terms
---

Vircom helps MSPs manage email filtering and domain authentication across client organisations. Its partner portal adds administration and reporting to services from other security suppliers.
