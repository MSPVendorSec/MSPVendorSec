---
checked: 2026-12-30
question: Can you identify the potential data set for one client and verify every affected automation after a
  key change?
request: A client-specific scope statement, the available audit fields and a sequence for rotating keys and
  testing integrations.
cases:
  - event: 2026-12-20-freshdesk-production
    title: Freshdesk production
    scope: An unauthorised party queried production databases. Freshworks warned about potential access to ticket
      content and authentication information.
    disclosure: Freshworks became aware on 20–21 Dec 2026. It updated the public incident FAQ on 23 Dec.
    containment: Freshworks said it addressed the vulnerability and began investigating. It advised customers to
      treat potentially accessed information as exposed.
    recovery: Customers were told to review connected apps before changing keys. An old key stops working
      immediately, so dependent workflows require updating and testing.
    follow_up: The FAQ included password, two-factor authentication and audit guidance. Freshworks said it would
      communicate further relevant findings.
    gap: Available logs did not record complete query results. Which records can be ruled out for each tenant?
    sources:
      - label: Freshworks public Freshdesk incident FAQ
        url: https://support.freshdesk.com/support/solutions/articles/50000014592-freshdesk-security-notification-faq
---

Freshworks explained both the limit of its investigation and the effect of replacing a key on running workflows. The recovery steps require coordination with every integration owner.
