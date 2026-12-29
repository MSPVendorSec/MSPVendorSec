---
entity: N-able
primary_use: Endpoint management
staff:
  size: 1,852
  basis: As at Dec 2025
  source: https://www.sec.gov/Archives/edgar/data/1834488/000183448826000007/nabl-20251231.htm
since: 2000
base: Burlington, Massachusetts, US
age_basis: The original business began in 2000. The current independent company separated from
  SolarWinds in July 2021.
checked: 2026-12-29
company_sources:
  - label: Origins and acquisition
    url: https://www.accel-kkr.com/case-study/n-able/
  - label: Investor FAQ and headquarters
    url: https://investors.n-able.com/resources/faqs/default.aspx
  - label: Company separation
    url: https://www.n-able.com/press/press-releases/solarwinds-completes-spin-off-of-its-msp-business-n-able-inc-begins-trading-as-independent-publicly-traded-company
hosting_note: N-central can run on N-able’s service or an MSP’s own servers, including servers the
  MSP deploys in Azure or AWS. SpamExperts offers Hosted Cloud and Local Cloud on customer
  infrastructure.
hosting_sources:
  - label: N-central architecture
    url: https://documentation.n-able.com/N-central/CMMC/userguide/Content/Further_Reading/Security/Security_Architecture.html
  - label: MSP Manager
    url: https://documentation.n-able.com/remote-management/userguide/Content/msp_manager.htm
  - label: SpamExperts hosting options
    url: https://documentation.n-able.com/spamexperts/userguide/Content/Integration/integrations-addons.htm
  - label: Local Cloud
    url: https://documentation.n-able.com/spamexperts/userguide/Content/se/lc/local-cloud.htm
  - label: N-able products
    url: https://www.n-able.com/products
products:
  - area: Server management
    names:
      - N-central
    source: https://documentation.n-able.com/N-central/CMMC/userguide/Content/Further_Reading/Security/Security_Architecture.html
    hosting: both
  - area: Endpoint services
    names:
      - N-sight
      - Take Control
    source: https://www.n-able.com/products
    hosting: cloud
  - area: Recovery and security
    names:
      - Cove Data Protection
      - Adlumin
      - Mail Assure
      - Passportal
      - EDR
      - DNS Filtering
    source: https://www.n-able.com/products
    hosting: cloud
  - area: Service delivery
    names:
      - MSP Manager
    source: https://www.n-able.com/products
    hosting: cloud
  - area: Email filtering
    names:
      - SpamExperts
    source: https://www.n-able.com/blog/mail-assure-incident-update
    hosting: both
incident_review:
  checked: 2026-12-29
  note: The review covered N-central disclosures, Mail Assure, SpamExperts and regulatory filings on
    the former parent. Only events with documented relevance to the MSP business appear here.
  sources:
    - label: Corporate filing
      url: https://www.sec.gov/Archives/edgar/data/1834488/000183448822000040/nabl-20211231.htm
    - label: N-central updates
      url: https://www.n-able.com/blog/continuing-to-strengthen-n-central-hotfix-5-now-available
    - label: Mail Assure report
      url: https://www.n-able.com/blog/mail-assure-incident-update
---

MSPs use N-able for endpoint management, recovery and security. The **management console, customer endpoints and email delivery** are separate systems. A report about one does not establish that the others were affected.
