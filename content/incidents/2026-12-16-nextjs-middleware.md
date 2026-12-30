---
date: 2026-12-16
date_basis: notice
kind: exploitation
status: confirmed
severity: medium
hosting: self-hosted
hosting_note: The Next.js advisory distinguishes self-hosted deployments from Vercel-hosted applications protected by the platform.
severity_reason: Protected resources could be exposed in applications that relied on middleware for authorisation. The catalog does not identify specific victims or losses.
title: Exploitation confirmed for a Next.js application access issue
affects:
  vercel: Next.js middleware · CVE-2025-29927
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2025-29927
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-29927
  - label: Product security advisory
    url: https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw
---

The framework maintainers issued an advisory in 2025. The US exploitation listing came in December 2026. Assess the deployment and where it enforced access decisions before attributing any impact to a particular application.
