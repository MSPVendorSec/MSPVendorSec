---
selection: incident
entity: Barracuda Networks, Inc.
primary_use: Email security and cloud backup
since: 2003
base: Campbell, California, US
age_basis: Barracuda identifies 2003 as its founding year in California.
staff:
  size: 1,001–5,000
  basis: Company size band, LinkedIn, Dec 2026
  source: https://ca.linkedin.com/company/barracuda-networks
checked: 2026-12-30
company_sources:
  - label: Barracuda Trust Center corporate details
    url: https://trust.barracuda.com/company
  - label: Barracuda company history, 2018
    url: https://blog.barracuda.com/2018/11/14/executives-reflect-on-15-years-of-barracuda
hosting_note: A client or its MSP runs a physical or virtual Email Security Gateway. Barracuda operates the
  cloud backup service. Confirm which appliances actually received an automatic update.
hosting_sources:
  - label: Mail filtering
    url: https://assets.barracuda.com/assets/docs/dms/Barracuda_Email_Security_Gateway_Product_Description.pdf#page=2
  - label: SaaS recovery
    url: https://www.barracuda.com/products/email-protection/cloud-to-cloud-backup
products:
  - area: Mail filtering
    names:
      - Barracuda Email Security Gateway
    hosting: self-hosted
    source: https://assets.barracuda.com/assets/docs/dms/Barracuda_Email_Security_Gateway_Product_Description.pdf#page=2
  - area: SaaS recovery
    names:
      - Cloud-to-Cloud Backup for Microsoft 365
      - Cloud-to-Cloud Backup for Google Workspace
    hosting: cloud
    source: https://www.barracuda.com/products/email-protection/cloud-to-cloud-backup
incident_review:
  checked: 2026-12-30
  note: The 2023 campaign required replacement of compromised devices. The two 2026 publications describe
    separate issues and give different verification instructions.
  sources:
    - label: Barracuda ESG advisory for CVE-2026-151754
      url: https://trust.barracuda.com/security/cve-2026-151754
    - label: Barracuda appliance advisory for the November issues
      url: https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection
    - label: Barracuda ESG investigation, 30 May 2023 and subsequent updates
      url: https://trust.barracuda.com/security/esg-vulnerability
---

Track the appliance serial number, patch state and credentials used for mail delivery for each client. Recovery from compromise can require hardware replacement even when the software reports a current version.
