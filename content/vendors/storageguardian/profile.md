---
entity: Storage Guardian
primary_use: Cloud backup and recovery
since: 1999
base: Toronto, Ontario, Canada
age_basis: The founding year refers to Storage Guardian.
checked: 2026-12-29
staff:
  size: "14"
  source: https://www.msp-navigator.com/vendors/storage-guardian
  basis: MSP Navigator staff estimate
company_sources:
  - url: https://channelbuzz.ca/2017/03/backup-provider-storage-guardian-deepens-connectwise-integration-20526/
    label: Company background
  - url: https://www.msp-navigator.com/vendors/storage-guardian
    label: Company details
hosting_note: Storage Guardian supplies cloud backup and recovery services to providers. Customer backup software can still operate on the local network.
hosting_sources:
  - url: https://www.storageguardian.com/veeam-backup-and-replication
    label: Service architecture
  - url: https://www.msp-navigator.com/vendors/storage-guardian
    label: Deployment details
products:
  - area: Data protection
    hosting: cloud
    names:
      - Storage Guardian cloud backup
      - Disaster recovery
    source: https://www.storageguardian.com/about-us
  - area: Off-site backup
    hosting: cloud
    names:
      - Veeam Cloud Connect
    source: https://www.storageguardian.com/veeam-backup-and-replication
  - area: Continuity planning
    hosting: cloud
    names:
      - DR Runbook
    source: https://marketplace.connectwise.com/vendors/storage-guardian/storage-guardian
incident_review:
  checked: 2026-12-29
  note: The status archive repeated a single impersonation warning for multiple gateways. The warning did not identify any backup data loss.
  sources:
    - url: https://status.storageguardian.com/ServerPortal/
      label: Service status and past incidents
    - url: https://marketplace.connectwise.com/vendors/storage-guardian/storage-guardian
      label: ConnectWise integration listing
---

MSPs can keep an off-site copy of backups with Storage Guardian and plan recovery using its runbook tool. The service also supports providers working with Veeam.
