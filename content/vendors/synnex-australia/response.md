---
checked: 2026-12-30
question: How will you reconcile lost delegated access against each tenant and safely grant any support rights
  that remain necessary?
request: A timeline for the affected tenant, a record of delegated access removal and a least-privilege
  approval process for reinstatement.
cases:
  - event: 2026-12-27-synnex-australia-delegated-access
    title: CSP sign-in
    scope: Huntress observed successful token requests in at least 426 monitored tenants. Synnex confirmed access
      to some customer tenants, including Azure Key Vault and Resource Manager.
    disclosure: Huntress reported activity on 27 Dec 2026. Synnex said it discovered the incident on 28 Dec,
      traced it to 27 Dec and emailed affected resellers.
    containment: Synnex revoked sessions, removed unauthorised users, audited permissions and removed Microsoft
      GDAP access across all partners.
    recovery: Partners were asked to check accounts, roles, applications and sign-in changes. The statement gives
      no completion time for individual tenant reviews.
    follow_up: Synnex said it was tightening its access policies. Verify both directory permissions and Azure
      resource access before restoring support arrangements.
    gap: How many tenants had confirmed resource access, and which secrets, if any, require replacement?
    sources:
      - label: Synnex Australia partner notice on the 27 Dec 2026 incident
        url: https://synnex.com.au/en/Public/Menu/News/News--Events/synnex-cyber-security
      - label: Huntress investigation of delegated access on 27 December
        url: https://support.huntress.io/hc/en-us/articles/59012511408787-2026-December-Synnex-Vulnerability
---

Synnex confirmed an incident after independent detection and described a broad removal of partner access. It did not provide a public final count of tenants with confirmed resource access.
