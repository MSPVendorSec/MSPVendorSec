---
selection: incident
entity: AgileBits Inc. (1Password)
primary_use: Password management and access security
since: 2005
base: Toronto, Ontario, Canada (registered office)
age_basis: 1Password dates the business to 2005. Its legal statement identifies AgileBits as the parent of a
  remote workforce.
staff:
  size: 1,400+
  basis: 1Password company page, Dec 2026
  source: https://1password.com/company
checked: 2026-12-30
company_sources:
  - label: 1Password history and team size
    url: https://1password.com/company
  - label: AgileBits legal identity and registered office
    url: https://1password.com/files/modern-slavery-transparency-statement.pdf
hosting_note: 1Password operates the account and syncing services. Devices encrypt vault contents before
  syncing. A browser extension or a local command-line client still uses the hosted account.
hosting_sources:
  - label: Client vaults
    url: https://1password.com/managed-service-provider-security
  - label: Application credentials
    url: https://1password.com/features/secrets-management
  - label: Architecture and vault encryption
    url: https://support.1password.com/1password-security/
products:
  - area: Client vaults
    names:
      - 1Password Enterprise Password Manager – MSP Edition
      - MSP console
    hosting: cloud
    source: https://1password.com/managed-service-provider-security
  - area: Application credentials
    names:
      - 1Password Secrets Management
    hosting: cloud
    source: https://1password.com/features/secrets-management
incident_review:
  checked: 2026-12-30
  note: In 2023 the access was to workforce identity. In 2026 a compromised backend exposed account information.
    The two investigations reached different conclusions about customer impact.
  sources:
    - label: 1Password root cause and remediation report
      url: https://1password.com/blog/security-incident-root-cause-remediation-nov-2026
    - label: 1Password incident report, 23 Oct 2023, updated 25 Oct
      url: https://1password.com/blog/okta-incident
---

An MSP can administer several client organisations through one console. Keep employee access to the vendor’s development systems separate from customer access to encrypted vaults when deciding which credentials to rotate.
