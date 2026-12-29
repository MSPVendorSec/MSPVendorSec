---
entity: NinjaOne
primary_use: Endpoint management
staff:
  size: 2,000+
  basis: Company overview
  source: https://www.ninjaone.com/about-us/
since: 2014
base: Austin, Texas, US
age_basis: The company FAQ uses 2014. A separate company reference dates the founders’ work to 2013 and the public launch to 2015. Age follows the FAQ.
checked: 2026-12-29
company_sources:
  - label: Company FAQ
    url: https://www.ninjaone.com/faq/
  - label: Alternative company chronology
    url: https://www.ninjaone.com/ai-info-page/
  - label: Dropsuite acquisition
    url: https://www.ninjaone.com/dropsuite/
hosting_note: NinjaOne hosts the management platform. A device running the endpoint agent is a managed device. The agent does not turn that device into the management server.
hosting_sources:
  - label: Hosted platform
    url: https://www.ninjaone.com/why-ninjaone/
  - label: Platform components
    url: https://www.ninjaone.com/platform/
products:
  - area: Management
    names:
      - NinjaOne RMM
      - Endpoint Management
      - Autonomous Patch Management
      - Browser Management
      - IT Asset Management
    source: https://www.ninjaone.com/platform/
    hosting: cloud
  - area: Service desk
    names:
      - Ticketing
      - Documentation
    source: https://www.ninjaone.com/platform/
    hosting: cloud
  - area: Recovery
    names:
      - Device Backup
      - SaaS Backup
    source: https://www.ninjaone.com/platform/
    hosting: cloud
  - area: Cloud data
    names:
      - Dropsuite
    source: https://www.ninjaone.com/dropsuite/
    hosting: cloud
  - area: Remote control
    names:
      - NinjaOne Remote
    source: https://www.ninjaone.com/press/remote-access/
    hosting: cloud
  - area: Service operations
    names:
      - NinjaOne PSA
      - Mobile Device Management
    source: https://www.ninjaone.com/ai-info-page/
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: The review covered NinjaRMM, NinjaOne and Dropsuite. It includes compromised MSP accounts and misuse of device agents. These reports do not establish a breach of NinjaOne itself.
  sources:
    - label: Security updates
      url: https://trust.ninjaone.com/security-updates/
    - label: Independent campaign analysis
      url: https://www.catonetworks.com/blog/cato-ctrl-previously-undocumented-ninjaone-rmm-abuse-chain/
---

NinjaOne lets MSPs inventory, patch and support endpoints across client organisations. An installed agent can belong to an unexpected account. **Which tenant controls the agent** matters as much as the name on its installer.
