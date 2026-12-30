---
selection: incident
entity: Vercel Inc.
primary_use: Web application deployment and hosting
since: 2015
base: San Francisco, California, US
age_basis: The founders trace the business to 2015. ZEIT announced the Vercel name in 2020.
staff:
  size: 501–1,000
  basis: Public company profile, checked 30 Dec 2026
  source: https://www.linkedin.com/company/vercel
checked: 2026-12-30
company_sources:
  - label: Vercel founders on company origins
    url: https://vercel.com/blog/series-f
  - label: ZEIT becomes Vercel, 2020
    url: https://vercel.com/blog/zeit-is-now-vercel
  - label: Vercel company profile
    url: https://www.linkedin.com/company/vercel
  - label: Vercel corporate privacy notice
    url: https://vercel.com/legal/privacy-notice
hosting_note: Vercel operates its hosting platform. Next.js applications can also run on infrastructure
  managed by an MSP or its customer.
hosting_sources:
  - label: Web hosting
    url: https://vercel.com/platform
  - label: Web framework
    url: https://vercel.com/docs/frameworks/full-stack/nextjs
  - label: Next.js self-hosting guide
    url: https://nextjs.org/docs/app/guides/self-hosting
products:
  - area: Web hosting
    names:
      - Vercel platform
    hosting: cloud
    source: https://vercel.com/platform
  - area: Web framework
    names:
      - Next.js
    hosting: both
    source: https://vercel.com/docs/frameworks/full-stack/nextjs
incident_review:
  checked: 2026-12-30
  note: The Next.js advisory specifically describes protection for Vercel-hosted deployments. The April 2026
    intrusion affected the provider’s internal systems and some customers.
  sources:
    - label: Next.js middleware advisory for CVE-2025-29927
      url: https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw
    - label: Vercel security bulletin, 19 Apr to 16 Oct 2026
      url: https://vercel.com/kb/bulletin/vercel-april-2026-security-incident
---

An MSP responsible for web applications needs an inventory of who deploys each site and where its secrets are managed. Framework fixes and a hosting provider’s account response can require separate work.
