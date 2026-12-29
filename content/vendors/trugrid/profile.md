---
entity: TruGrid
primary_use: Secure remote access
since: 2018
base: Schaumburg, Illinois, US
age_basis: The founding year refers to TruGrid.
checked: 2026-12-29
staff:
  size: 11–50
  source: https://www.linkedin.com/company/trugrid
  basis: LinkedIn company size band
company_sources:
  - url: https://www.trugrid.com/press-kit/
    label: Company background
  - url: https://www.linkedin.com/company/trugrid
    label: Company details
hosting_note: TruGrid hosts the control service in Azure. Target desktops and applications may remain on customer premises.
hosting_sources:
  - url: https://www.trugrid.com/security/
    label: Service architecture
  - url: https://www.trugrid.com/
    label: Deployment details
products:
  - area: Remote access and device management
    hosting: cloud
    names:
      - TruGrid SecureRDP
      - TruGrid BitLocker Management
    source: https://marketplace.microsoft.com/en-us/product/nedesktopsoftwareincdbatrugrid.trugridplans?tab=overview
incident_review:
  checked: 2026-12-29
  note: The review separated reports about attacks on exposed Remote Desktop services from events specifically involving TruGrid. The sources reviewed did not identify an incident affecting TruGrid’s hosted service.
  sources:
    - url: https://www.trugrid.com/security-policy/
      label: Security policy
    - url: https://www.trugrid.com/security/
      label: Security and compliance
---

Providers give customers remote access to Windows desktops and applications and manage disk encryption policies for Windows devices. TruGrid supports both public and private desktop environments.
