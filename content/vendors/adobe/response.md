---
checked: 2026-12-30
question: When a defect affects both service models, how will you show which client environments were fixed
  and which may have been accessed?
request: A release history for the managed service and a customer installation checklist with post-update
  verification.
cases:
  - event: 2026-12-16-experience-manager-requests
    title: Experience Manager
    scope: CISA later confirmed exploitation of one flaw from a broader Experience Manager bulletin. The listing
      does not identify victim installations.
    disclosure: Adobe published APSB25-90 on 9 Sep 2025 and updated it on 2 Oct. CISA listed the defect on 16 Dec 2026.
    containment: Adobe released fixes and directed administrators to the update for each supported product line.
    recovery: Cloud Service received automatic updates. A client with a self-managed site needs to confirm its
      deployed version and review earlier activity.
    follow_up: The later exploitation listing changes the investigation priority for sites with a gap in patch coverage.
    gap: The advisory does not say when attacks began or establish whether a particular hosted tenant was
      affected.
    sources:
      - label: CISA exploitation record for CVE-2025-54249
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-54249
      - label: Adobe Experience Manager bulletin APSB25-90
        url: https://helpx.adobe.com/security/products/experience-manager/apsb25-90.html
  - event: 2013-10-03-adobe-customer-accounts
    title: Customer accounts
    scope: Intruders accessed account IDs and encrypted passwords. Adobe also reported removal of customer order
      and payment information.
    disclosure: On 3 Oct 2013 Adobe described the findings while its investigation was still underway.
    containment: Adobe reset relevant passwords, alerted payment processors and began notifying affected customers.
    recovery: Users were asked to set a new password and change reused credentials elsewhere. A reset could not
      recover data already taken.
    follow_up: Adobe offered eligible customers credit monitoring and said it was working with law enforcement.
    gap: The early notice does not establish that each customer reset every reused password.
    sources:
      - label: Adobe customer security announcement, 3 Oct 2013
        url: https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement
  - event: 2023-07-19-adobe-coldfusion-update
    title: ColdFusion follow-up fix
    scope: Adobe confirmed limited attacks against ColdFusion. A July update had left a way around an earlier
      correction.
    disclosure: Rapid7 and Adobe disclosed the initial issue on 11 Jul 2023. Adobe’s 19 Jul bulletin acknowledged
      attacks against the related flaw.
    containment: Adobe issued new updates for the affected ColdFusion branches. Administrators needed to revisit
      servers already patched that month.
    recovery: Recheck the installed update against the later bulletin and review application logs for the time
      between releases.
    follow_up: Rapid7 published its reporting timeline and described the gap in the earlier correction.
    gap: How did the provider reopen completed patch tickets and verify that every server received the later
      update?
    sources:
      - label: Adobe bulletin APSB23-47, 19 Jul 2023
        url: https://helpx.adobe.com/security/products/coldfusion/apsb23-47.html
      - label: Rapid7 disclosure timeline, 19 Jul 2023
        url: https://www.rapid7.com/blog/post/2023/07/19/cve-2023-38205-adobe-coldfusion-access-control-bypass-fixed/
---

Adobe distinguishes automatic cloud servicing from customer upgrades. Its 2013 account incident required a separate response for passwords and payment records.
