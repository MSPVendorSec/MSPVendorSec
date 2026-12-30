---
selection: incident
entity: Pipedream (a Workday company)
primary_use: Hosted integrations and API connections
since: 2019
base: San Francisco, California, US (Pipedream listing)
age_basis: Pipedream dates its start to 2019. Workday’s corporate history confirms its acquisition. The size
  band refers to Pipedream’s own listing.
staff:
  size: 11–50
  basis: Pipedream company listing, checked Dec 2026
  source: https://www.linkedin.com/company/pipedreamhq
checked: 2026-12-30
company_sources:
  - label: Pipedream company background, 17 May 2022
    url: https://www.prnewswire.com/news-releases/pipedream-closes-20-million-series-a-funding-round-led-by-true-ventures-301549167.html
  - label: Workday acquisition history
    url: https://www.workday.com/en-ae/company/about-workday/our-story.html
  - label: Pipedream company listing
    url: https://www.linkedin.com/company/pipedreamhq
hosting_note: Pipedream hosts Connect and previously hosted Workflows. Client applications can delegate calls
  to the platform using connected identities. Export access to a retired workflow does not mean the workflow
  can run.
hosting_sources:
  - label: Embedded integrations
    url: https://pipedream.com/docs/connect
  - label: Legacy automation
    url: https://status.pipedream.com/incidents/b0z0nrj3gdk9
products:
  - area: Embedded integrations
    names:
      - Pipedream Connect
      - Connect API
    hosting: cloud
    source: https://pipedream.com/docs/connect
  - area: Legacy automation
    names:
      - Pipedream Workflows (retired December 2026)
      - Workflow export tool
    hosting: cloud
    source: https://status.pipedream.com/incidents/b0z0nrj3gdk9
incident_review:
  checked: 2026-12-30
  note: Pipedream distinguished stolen static keys from broader precautionary revocations. The later status
    updates also distinguish the return of Connect from availability of a Workflows export tool.
  sources:
    - label: Pipedream incident updates and recovery timeline
      url: https://status.pipedream.com/incidents/b0z0nrj3gdk9
---

An MSP may rely on Pipedream either directly or through an application that uses Connect. Map client authorisations and identify automations that need a replacement execution service after the Workflows retirement.
