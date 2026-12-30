---
selection: incident
entity: Synnex Australia Pty Ltd
primary_use: Australian IT distribution and delegated cloud support
since: 1997
base: Melbourne, Victoria, Australia
age_basis: The year is the Australian company’s incorporation date. The review concerns Synnex Australia, a
  separate distributor from TD SYNNEX.
staff:
  size: "454"
  basis: Australia, 30 Jun 2025, company statement
  source: https://www.synnex.com.au/contentassets/dc27611dec0243ff83be67ba00a61680/modern-slavery-statement-synnex-y24-25.pdf#page=2
checked: 2026-12-30
company_sources:
  - label: Synnex Australia incorporation and operations
    url: https://www.synnex.com.au/en/Public/Menu/corporate-responsibility/modern-slavery/
  - label: Synnex Australia workforce and headquarters, FY2025
    url: https://www.synnex.com.au/contentassets/dc27611dec0243ff83be67ba00a61680/modern-slavery-statement-synnex-y24-25.pdf#page=2
hosting_note: Synnex used delegated rights in Microsoft-hosted environments. Hardware fulfilment and lifecycle
  services are distribution activities outside the cloud and self-hosted software categories.
hosting_sources:
  - label: Cloud distribution
    url: https://synnex.com.au/en/Public/Menu/News/News--Events/synnex-cyber-security
  - label: Channel services
    url: https://www.synnex.com.au/en/Public/Menu/corporate-responsibility/modern-slavery/
products:
  - area: Cloud distribution
    names:
      - Microsoft CSP partner administration
      - Delegated Microsoft tenant support
    hosting: cloud
    source: https://synnex.com.au/en/Public/Menu/News/News--Events/synnex-cyber-security
  - area: Channel services
    names:
      - Hardware and software distribution
      - Lifecycle management
    hosting: not-applicable
    source: https://www.synnex.com.au/en/Public/Menu/corporate-responsibility/modern-slavery/
incident_review:
  checked: 2026-12-30
  note: Huntress counted tenants in which it saw token requests. Synnex separately confirmed access to some
    customer environments. Those two populations cannot be assumed to be identical.
  sources:
    - label: Synnex Australia partner notice on the 27 Dec 2026 incident
      url: https://synnex.com.au/en/Public/Menu/News/News--Events/synnex-cyber-security
---

A reseller may obtain Microsoft services through another supplier that uses Synnex. Map each client’s partner relationships and Azure subscriptions to the actual distributor before deciding the client is outside the scope of a notice.
