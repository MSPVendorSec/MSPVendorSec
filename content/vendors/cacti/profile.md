---
selection: incident
entity: Cacti open-source project
primary_use: Network measurement and graphing
since: 2001
base: Distributed open-source project
age_basis: The project documentation dates its creation to 2001. There is no single vendor headcount for the project.
checked: 2026-12-30
company_sources:
  - label: Cacti documentation on the project origins
    url: https://github.com/Cacti/documentation/blob/develop/Viewing-Graphs.md
  - label: Cacti maintainers and repositories
    url: https://github.com/Cacti
hosting_note: The operator installs Cacti and can run the optional Spine poller. Both sit inside the
  operator’s security and upgrade boundary.
hosting_sources:
  - label: Monitoring and graphs
    url: https://cacti.sourceforge.net/
  - label: Data collection
    url: https://files.cacti.net/docs/pdf/manual.pdf#page=9
products:
  - area: Monitoring and graphs
    names:
      - Cacti Core
      - RRDtool integration
    hosting: self-hosted
    source: https://cacti.sourceforge.net/
  - area: Data collection
    names:
      - Cacti Spine
    hosting: self-hosted
    source: https://files.cacti.net/docs/pdf/manual.pdf#page=9
incident_review:
  checked: 2026-12-30
  note: Release advisories describe fixed software. Attack observations came from independent researchers. A
    December 2026 configuration advisory alone does not establish another incident.
  sources:
    - label: watchTowr update on observed exploitation
      url: https://watchtowr.com/intelligence/4http2root-cacti-zero-day-faq/
    - label: FortiGuard Labs campaign report, 29 Mar 2023
      url: https://www.fortinet.com/blog/threat-research/moobot-strikes-again-targeting-cacti-and-realtek-vulnerabilities
---

An MSP may operate one monitoring installation across multiple clients. Map pollers, credentials and the devices they can reach so the recovery plan covers the monitored networks as well as the graphing server.
