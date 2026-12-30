---
date: 2026-12-27
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: The activity involved customer cloud tenants and delegated access through Microsoft Entra.
severity_reason: Unauthorised access extended to customer cloud resources. The distributor did not publish a final count of affected tenants.
title: Synnex Australia confirms unauthorised access to customer tenants
affects:
  synnex-australia: Microsoft delegated administration, Azure Key Vault and Azure Resource Manager
checked: 2026-12-30
sources:
  - label: Synnex Australia partner notice on the 27 Dec 2026 incident
    url: https://synnex.com.au/en/Public/Menu/News/News--Events/synnex-cyber-security
  - label: Huntress investigation of delegated access on 27 December
    url: https://support.huntress.io/hc/en-us/articles/59012511408787-2026-December-Synnex-Vulnerability
---

Huntress attributed successful token requests in at least 426 monitored tenants to a Synnex Australia technician identity. Synnex Australia says it detected the 27 December activity the next day and confirmed that some customer tenants were accessed, including Azure Key Vault and Resource Manager. It revoked sessions, removed delegated access for all partners and contacted affected resellers. The number of observed token requests cannot establish how many tenants had data accessed.
