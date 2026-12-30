---
checked: 2026-12-30
question: After a distributor incident, how do you show which tenants were reached and which delegated rights remain?
request: A tenant-level activity report, dated permission changes and the approval record for any renewed
  support access.
cases:
  - event: 2026-12-19-dicker-data-csp
    title: CSP administration
    scope: Dicker Data initially reported 62 tenants targeted across 53 partners. It later confirmed access to 57
      tenants belonging to 48 partners and their customers.
    disclosure: The incident occurred on 19–20 Dec 2026. Dicker Data published a partner notice on 21 Dec and an
      ASX update on 22 Dec.
    containment: It terminated sessions, removed unauthorised access, contacted affected partners and engaged Microsoft.
    recovery: Partners were asked to check accounts, roles and sign-in changes. Dicker Data reported no evidence
      of data theft in the initial update.
    follow_up: On 24 Dec it described removing high-privilege delegated relationships and options for reducing
      Azure permissions while retaining support.
    gap: Which access changes have been verified in each subscription, and what activity preceded containment?
    sources:
      - label: Dicker Data incident update and partner instructions
        url: https://www.dickerdata.com.au/blog/cyber-security-incident-update
      - label: Dicker Data ASX announcement, 22 Dec 2026
        url: https://announcements.asx.com.au/asxpdf/20261222/pdf/0784ynx0g318wc.pdf
      - label: Dicker Data permission changes, 24 Dec 2026
        url: https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions
---

Dicker Data distinguished targeted from accessed tenants and described which permissions it would remove. Partners still had to reconcile the access retained in individual subscriptions.
