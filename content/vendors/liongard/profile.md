---
entity: Liongard
primary_use: Asset and configuration monitoring
since: 2015
base: Houston, Texas, US
age_basis: Founding year in the company profile.
staff:
  size: 51–200
  basis: LinkedIn size range
  source: https://www.linkedin.com/company/liongard/
checked: 2026-12-29
company_sources:
  - label: Company profile
    url: https://www.linkedin.com/company/liongard/
  - label: Company overview
    url: https://www.liongard.com/about/
  - label: Product history
    url: https://www.liongard.com/media-press/liongard-launches-liongardiq-a-bold-evolution-in-attack-surface-management/
hosting_note: Liongard runs as a hosted service. Some integrations use a locally installed agent to
  reach private systems. That agent does not host the Liongard application.
hosting_sources:
  - label: Platform and agent FAQ
    url: https://www.liongard.com/faq/
products:
  - area: Asset visibility
    source: https://www.liongard.com/products/liongardiq/
    names:
      - LiongardIQ
      - Asset discovery
      - Change monitoring
    hosting: cloud
  - area: Configuration history
    source: https://www.liongard.com/products/how-does-liongard-work
    names:
      - Inspectors
      - Configuration snapshots
    hosting: cloud
  - area: Reporting and integrations
    source: https://www.liongard.com/about/
    names:
      - Visual Insights Pro
      - Liongard MCP
    hosting: cloud
  - area: Exposure management
    source: https://www.liongard.com/media-press/liongard-launches-threatimpactiq-for-intelligent-vulnerability-risk-prioritization-and-remediation/
    names:
      - ThreatImpactIQ
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The review found a false positive involving the Liongard agent and a separate offer of support
    following the Kaseya attack. Neither establishes an incident at Liongard.
  sources:
    - label: Trust centre
      url: https://www.liongard.com/trust-center/
    - label: Status history
      url: https://status.liongard.com/history
    - label: Archived false positive notice
      url: https://isdown.app/status/liongard/incidents/481346-liongard-agent-update-sentinelone-false-positive
    - label: Kaseya support statement
      url: https://www.liongard.com/blog/liongard-offers-support/
---

Liongard collects snapshots of client configurations. An MSP can compare those snapshots to see which settings, identities or devices changed around an incident. The history available depends on which systems the MSP connected and when it began monitoring them.
