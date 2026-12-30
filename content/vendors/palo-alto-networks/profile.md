---
selection: incident
entity: Palo Alto Networks, Inc.
primary_use: Firewall, secure access and cloud management
since: 2005
base: Santa Clara, California, US
age_basis: The company incorporated in Delaware in March 2005. Staff figures include subsidiaries.
staff:
  size: ≈21,921
  basis: Group workforce, 31 Jul 2026
  source: https://www.sec.gov/Archives/edgar/data/1327567/000130817926000432/panw-20261027.htm
checked: 2026-12-30
company_sources:
  - label: Palo Alto Networks FY2026 filing
    url: https://www.sec.gov/Archives/edgar/data/1327567/000132756726000023/panw-20260731.htm
  - label: Workforce in 2026 proxy statement
    url: https://www.sec.gov/Archives/edgar/data/1327567/000130817926000432/panw-20261027.htm
hosting_note: PAN-OS firewalls and Panorama can be administered directly by the customer or MSP. Prisma Access
  and Strata Cloud Manager have separate service owners and update schedules.
hosting_sources:
  - label: Network edge
    url: https://security.paloaltonetworks.com/CVE-2026-0342
  - label: Cloud security and management
    url: https://docs.paloaltonetworks.com/ngfw/getting-started/onboard-your-ngfws
products:
  - area: Network edge
    names:
      - PAN-OS firewalls
      - GlobalProtect gateway
      - Panorama
    hosting: self-hosted
    source: https://security.paloaltonetworks.com/CVE-2026-0342
  - area: Cloud security and management
    names:
      - Prisma Access
      - Strata Cloud Manager
    hosting: cloud
    source: https://docs.paloaltonetworks.com/ngfw/getting-started/onboard-your-ngfws
incident_review:
  checked: 2026-12-30
  note: The 2024 GlobalProtect compromise required investigation beyond patching. The 2026 sign-in advisory
    explains configuration-dependent exposure and separately addresses hosted access customers.
  sources:
    - label: Palo Alto Networks advisory, 12 Apr 2024
      url: https://security.paloaltonetworks.com/CVE-2024-3400
    - label: PAN-OS sign-in advisory for CVE-2026-0342
      url: https://security.paloaltonetworks.com/CVE-2026-0342
---

Use configuration evidence rather than brand alone to decide whether a firewall is in scope. Document the management service, sign-in method and external access features for every device.
