---
entity: ConnectSecure
primary_use: Vulnerability and compliance management
since: 2021
base: Tampa, Florida, US
age_basis: CyberCNS began in 2021 and adopted the ConnectSecure name in 2022.
checked: 2026-12-29
staff:
  size: "70"
  source: https://connectsecure.com/news/global-push-ai-rollout-mark-next-phase-of-tampa-based-connectsecures-growth-the-tampa-bay-business-journal
  basis: Company growth update
company_sources:
  - url: https://connectsecure.com/hubfs/CyberCNS-rebranding-to-ConnectSecure.pdf#page=1
    label: Company background
  - url: https://www.msspalert.com/editorial/news/peter-bellini-invests-in-msp-vulnerability-management-security-software-company
    label: Company details
  - url: https://connectsecure.com/for-msps
    label: Corporate history
  - url: https://connectsecure.com/news/global-push-ai-rollout-mark-next-phase-of-tampa-based-connectsecures-growth-the-tampa-bay-business-journal
    label: Additional company evidence
hosting_note: The hosted management portal collects findings from customer systems. A scanner or agent running on a local network is one component of the service.
hosting_sources:
  - url: https://status.myconnectsecure.com/
    label: Service architecture
  - url: https://connectsecure.com/platform
    label: Deployment details
products:
  - area: Assessment
    hosting: cloud
    names:
      - Vulnerability management
      - Cloud security assessment
    source: https://connectsecure.com/platform
  - area: Remediation
    hosting: cloud
    names:
      - Patch management
      - Compliance reporting
    source: https://connectsecure.com/
incident_review:
  checked: 2026-12-29
  note: ConnectSecure investigated an agent detection and reported that no malware was present. The review excluded notices about Ivanti Connect Secure, a separate product.
  sources:
    - url: https://connectsecure.com/support
      label: Agent alert clarification
    - url: https://status.myconnectsecure.com/
      label: Portal history
    - url: https://connectsecure.com/data-breach-policy
      label: Breach policy
---

ConnectSecure, previously CyberCNS, helps MSPs assess assets, prioritise remediation and report compliance across clients. It connects findings with patch and ticket workflows.
