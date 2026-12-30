---
checked: 2026-12-30
question: How do we identify the projects requiring a framework update or a credential change after a notice?
request: A deployment inventory, an example of a project activity review and proof that replacement
  credentials work and the previous values no longer do.
cases:
  - event: 2026-12-16-nextjs-middleware
    title: Next.js access checks
    scope: Applications relying on middleware for authorisation could be affected. The maintainers said
      deployments hosted on Vercel were automatically protected.
    disclosure: The Next.js project published its advisory on 21 Mar 2025. CISA listed known exploitation on 16 Dec 2026.
    containment: The maintainers listed patched versions and an interim option for teams unable to upgrade at once.
    recovery: Owners of self-hosted apps can verify the running release and retest authorisation on protected pages.
    follow_up: The CISA listing supports exploitation of the framework. Establishing impact on a specific site
      requires its deployment and access records.
    gap: Where does each app enforce authorisation, and how does the provider test it after deployment?
    sources:
      - label: CISA exploitation record for CVE-2025-29927
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-29927
      - label: Next.js middleware advisory for CVE-2025-29927
        url: https://github.com/vercel/next.js/security/advisories/GHSA-f82v-jwr5-mffw
  - event: 2026-04-19-vercel-internal-access
    title: Hosted project credentials
    scope: An attacker reached Vercel internal systems through an employee account connected to a compromised
      third-party tool. Some customer variables were exposed.
    disclosure: Vercel published a bulletin on 19 Apr 2026 and added findings on 22 and 23 Apr after expanding its
      review.
    containment: Vercel contacted affected customers, called for credential replacement and worked with external
      responders.
    recovery: Vercel reported completion of its remediation on 16 Oct. Customers still needed to verify
      replacements with each external service.
    follow_up: The vendor introduced team-wide visibility of environment variables and improved activity log
      filtering. It distinguished separate suspicious accounts from this incident.
    gap: Can the provider show which variables were readable and confirm every dependent service accepted the
      replacement?
    sources:
      - label: Vercel security bulletin, 19 Apr to 16 Oct 2026
        url: https://vercel.com/kb/bulletin/vercel-april-2026-security-incident
      - label: Vercel guidance on rotating secrets
        url: https://vercel.com/docs/environment-variables/rotating-secrets
---

The Next.js maintainers identified hosting-specific protections. Vercel’s separate account investigation expanded its notification group and documented a closure date.
