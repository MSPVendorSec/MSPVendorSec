---
entity: Slide
primary_use: Backup and disaster recovery
since: 2023
base: Norwalk, Connecticut, US
age_basis: The founding year refers to Slide.
checked: 2026-12-29
staff:
  size: 51–200
  source: https://www.linkedin.com/company/slide-tech
  basis: LinkedIn company size band
company_sources:
  - url: https://www.scalepad.com/integrations/slide-bcdr
    label: Company background
  - url: https://slide.tech/about
    label: Company details
  - url: https://slide.tech/news/slide-raises-70-million-series-b-led-by-general-ca
    label: Corporate history
hosting_note: Slide Box runs on site and replicates backups to Slide Cloud. Slide SaaS Backup protects Microsoft 365 in the cloud.
hosting_sources:
  - url: https://docs.slide.tech/
    label: Service architecture
  - url: https://slide.tech/products
    label: Deployment details
  - url: https://docs.slide.tech/saas/
    label: Product documentation
products:
  - area: Local and cloud recovery
    hosting: both
    names:
      - Slide BCDR
      - Slide Box
      - Slide Cloud
    source: https://docs.slide.tech/
  - area: Microsoft 365 protection
    hosting: cloud
    names:
      - Slide SaaS Backup
    source: https://docs.slide.tech/saas/
incident_review:
  checked: 2026-12-29
  note: The review covered Slide’s BCDR appliances, hosted infrastructure and SaaS Backup. The reviewed sources did not establish a public incident in these products.
  sources:
    - url: https://trust.slide.tech/
      label: Slide trust centre
    - url: https://docs.slide.tech/
      label: Product documentation
---

Slide combines recovery on a local appliance with off-site copies in Slide Cloud. MSPs can also manage backups for client Microsoft 365 tenants.
