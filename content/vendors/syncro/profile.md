---
entity: Syncro Technologies, Inc.
primary_use: RMM, PSA and Microsoft 365
since: 2017
base: Fully remote
age_basis: Syncro reports its founding in 2017. Earlier records refer to Servably, Inc.
staff:
  size: 51–200
  basis: LinkedIn size range
  source: https://www.linkedin.com/company/syncrosecure
checked: 2026-12-29
company_sources:
  - label: Company history
    url: https://syncrosecure.com/media-release/syncro-unveils-refreshed-brand-identity/
  - label: Company profile
    url: https://www.linkedin.com/company/syncrosecure
  - label: Platform overview
    url: https://syncrosecure.com/about/
  - label: Current service terms
    url: https://syncrosecure.com/terms-of-service/
  - label: Previous name and trademark history
    url: https://ised-isde.canada.ca/cipo/trademark-search/2470772?wbdisable=true
hosting_note: Syncro provides the management platform as a cloud service. The locally installed
  agents connect devices to that service. A report about an agent alone cannot establish a
  compromise of the hosted platform.
hosting_sources:
  - label: Platform delivery
    url: https://www.channele2e.com/news/syncro-launches-unified-psa-rmm-remote-access-platform-for-msps
  - label: Service availability
    url: https://docs.syncrosecure.com/en_US/security/backups-and-uptime
  - label: Managed cloud storage
    url: https://docs.syncrosecure.com/cloud-backup/syncro-cloud-backup-faq
products:
  - area: MSP operations
    source: https://community.syncromsp.com/t/introducing-syncro-extended-monitoring-management-xmm-rmm-psa-microsoft-365/17784
    names:
      - Syncro XMM
      - Remote monitoring and management (RMM)
      - Professional services automation (PSA)
      - Microsoft 365 management
    hosting: cloud
  - area: Identity and recovery
    source: https://syncrosecure.com/what-is-syncro/
    names:
      - Entra ID identity protection
      - Cloud Backup
      - Remote access
    hosting: cloud
  - area: Endpoint access
    source: https://www.bleepingcomputer.com/news/security/fake-lastpass-bitwarden-breach-alerts-lead-to-pc-hijacks/
    names:
      - SyncroMSP agent
    hosting: not-applicable
  - area: Remote support
    names:
      - Syncro Live Agent
    source: https://www.sophos.com/en-us/blog/a-familiar-playbook-with-a-twist-3am-ransomware-actors-dropped-virtual-machine-with-vishing-and-quick-assist
    hosting: not-applicable
incident_review:
  checked: 2026-12-29
  note: The public reports concern the use of Syncro software on victims’ devices. Syncro separately
    addressed illegitimate accounts in the MuddyWater campaign. None of these reports establishes
    unauthorised access to Syncro’s own environment.
  sources:
    - label: Partner response
      url: https://syncrosecure.com/blog/syncro-official-response-muddywaters/
    - label: Security practices
      url: https://academy.syncromsp.com/platform/security/
    - label: Joint advisory
      url: https://www.cisa.gov/sites/default/files/2023-05/aa23-131a_joint_csa_malicious_actors_exploit_cve-2023-27350_in_papercut_mf_and_ng.pdf#page=3
    - label: Independent investigation
      url: https://unit42.paloaltonetworks.com/luna-moth-callback-phishing/
---

Syncro combines endpoint management, tickets and billing with Microsoft 365 administration. For an incident involving an installed agent, the important distinction is **which organisation controls it**. An attacker can use their own account to manage a victim’s device.
