---
entity: Huntress
primary_use: Managed detection and response
since: 2015
base: Columbia, Maryland, US
age_basis: The founding year refers to Huntress.
checked: 2026-12-29
staff:
  size: "900"
  source: https://fortune.com/company/huntress-labs/
  basis: Fortune company profile
company_sources:
  - url: https://fortune.com/company/huntress-labs/
    label: Company background
  - url: https://www.huntress.com/press-release/huntress-channel-leader-jordan-redd-recognized-as-a-2024-crn-channel-chief
    label: Company details
hosting_note: Huntress monitors endpoint agents and connected cloud accounts through a managed service.
hosting_sources:
  - url: https://www.huntress.com/partners/msps
    label: Service architecture
  - url: https://support.huntress.io/hc/en-us/articles/15125647051923-What-is-the-Huntress-Managed-Security-Platform
    label: Deployment details
products:
  - area: Threat detection
    hosting: cloud
    names:
      - Managed EDR
      - Managed ITDR
      - Managed SIEM
    source: https://www.huntress.com/partners/msps
  - area: Security posture
    hosting: cloud
    names:
      - Managed Identity Security Posture Management
    source: https://www.huntress.com/press-release/huntress-surpasses-250-million-in-arr
  - area: Staff training
    names:
      - Managed Security Awareness Training
    source: https://www.huntress.com/partners/msps
    hosting: cloud
incident_review:
  checked: 2026-12-29
  note: Huntress reported separate incidents involving a test environment and a supplier connection. Its investigations of attacks at other organisations are outside this history.
  sources:
    - url: https://www.huntress.com/blog/investigating-unauthorized-access-huntress-qa-environment-incident
      label: Testing environment investigation
    - url: https://www.huntress.com/blog/klue-breach-investigation
      label: Klue investigation
    - url: https://support.huntress.io/hc/en-us/articles/52699517132435-2026-June-Klue-Security-Incident
      label: Customer notice
---

MSPs use Huntress to investigate endpoint and identity alerts across clients. Its analysts also work with providers on containment and recovery.
