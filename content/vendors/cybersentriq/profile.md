---
entity: CyberSentriq
primary_use: Email protection, backup and recovery
since: 2025
base: Galway, Ireland
age_basis: Redstor and TitanHQ formed CyberSentriq in 2025. The predecessor products have longer histories.
checked: 2026-12-29
staff:
  size: "210"
  source: https://www.msp-navigator.com/vendors/cybersentriq
  basis: MSP Navigator estimate
company_sources:
  - url: https://www.cybersentriq.com/news/cybersentriq-techround-top-40/
    label: Company background
  - url: https://www.msp-navigator.com/vendors/cybersentriq
    label: Company details
  - url: https://www.cybersentriq.com/careers/
    label: Corporate history
hosting_note: Backup runs as a cloud service. The TitanHQ portfolio includes vendor-hosted and provider-operated deployment options. Availability varies by product.
hosting_sources:
  - url: https://www.cybersentriq.com/backup-recovery/
    label: Service architecture
  - url: https://www.spamtitan.com/msp-security/
    label: Deployment details
products:
  - area: Data protection
    hosting: cloud
    names:
      - Cloud backup and recovery
    source: https://www.cybersentriq.com/backup-recovery/
  - area: TitanHQ portfolio
    hosting: both
    names:
      - SpamTitan Email Security
      - WebTitan DNS Filtering
      - SafeTitan Security Awareness
      - EncryptTitan Email Encryption
    source: https://www.spamtitan.com/msp-security/
incident_review:
  checked: 2026-12-29
  note: The review included Redstor and TitanHQ history, including SpamTitan and WebTitan. Public vulnerability findings and notices explicitly excluding service impact were separated from confirmed incidents.
  sources:
    - url: https://webtitancloud.freshdesk.com/support/solutions/folders/4000042036
      label: Product notices
    - url: https://www.cybersentriq.com/cybersentriq-data-processing-agreement/
      label: Data processing terms
    - url: https://sec-consult.com/vulnerability-lab/advisory/multiple-vulnerabilities-in-spamtitan/
      label: SpamTitan vulnerability disclosure
---

CyberSentriq combines Redstor backup and recovery with TitanHQ email, web and workforce security. Providers can deliver both kinds of protection to the same client base.
