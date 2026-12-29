---
entity: ThreatLocker
primary_use: Application control and endpoint security
since: 2017
base: Orlando, Florida, US
age_basis: The founding year refers to ThreatLocker.
checked: 2026-12-29
staff:
  size: 501–1,000
  source: https://www.linkedin.com/company/threatlockerinc
  basis: LinkedIn company size band
company_sources:
  - url: https://www.linkedin.com/company/threatlockerinc
    label: Company background
  - url: https://www.connectwise.com/case-studies/threatlocker
    label: Company details
hosting_note: ThreatLocker operates the portal. Software on each managed endpoint enforces policies locally.
hosting_sources:
  - url: https://threatlockerstatus.com/
    label: Service architecture
  - url: https://www.threatlocker.com/resources/blog/inside-the-threatlocker-nemesiis-response-lessons-from-the-first-hours.html
    label: Deployment details
  - url: https://www.threatlocker.com/resources/blog/unified-audit-your-questions-answered.html
    label: Product documentation
products:
  - area: Application control
    hosting: cloud
    names:
      - Allowlisting
      - Ringfencing
      - Zero Trust AI Control
    source: https://www.threatlocker.com/resources/blog/inside-the-threatlocker-nemesiis-response-lessons-from-the-first-hours.html
  - area: Endpoint oversight
    hosting: cloud
    names:
      - Unified Audit
      - Storage Control
    source: https://www.threatlocker.com/resources/blog/unified-audit-your-questions-answered.html
  - area: Response
    hosting: cloud
    names:
      - Managed detection and response
    source: https://www.crn.com/news/security/2024/partners-threatlocker-s-move-into-mdr-shows-they-are-owning-the-endpoint
incident_review:
  checked: 2026-12-29
  note: The December server incident triggered a precautionary shutdown. ThreatLocker reported that its policy blocked the attempted action and its log review found no evidence of further access.
  sources:
    - url: https://www.threatlocker.com/resources/blog/inside-the-threatlocker-nemesiis-response-lessons-from-the-first-hours.html
      label: December incident analysis
    - url: https://threatlockerstatus.com/
      label: Service status
---

MSPs define which applications can run and what those applications may access. ThreatLocker’s logs and managed response service help technicians investigate exceptions.
