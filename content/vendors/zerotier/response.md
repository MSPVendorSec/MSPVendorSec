---
checked: 2026-12-30
question: How will we establish fresh network trust and confirm only approved devices have returned?
request: An inventory of controller ownership, an administrator and device reconciliation and the result of a
  test migration with fallback access.
cases:
  - event: 2026-12-18-zerotier-hosted-controllers
    title: Hosted controller investigation
    scope: An intruder accessed ZeroTier systems. The investigation could not confirm whether the intruder read
      hosted controller keys.
    disclosure: ZeroTier placed access between 18 and 22 Dec 2026, with detection on 21 Dec. Its 25 Dec notice
      described the remaining uncertainty.
    containment: ZeroTier reported rotating credentials and security keys, deploying new servers, applying fixes
      and increasing monitoring.
    recovery: It advised owners to recreate affected networks, move approved devices and renew multi-factor
      authentication. Customer-held controller keys have a different exposure.
    follow_up: The vendor said networks created after its notice would use new hosted keys. It reported no
      evidence of unauthorised changes using the old keys.
    gap: How can an administrator demonstrate that all devices have moved and the former network can no longer
      reach client systems?
    sources:
      - label: ZeroTier incident update and controller FAQ
        url: https://status.zerotier.com/posts/details/PEAUZTB
      - label: Brandefense coverage of the remaining uncertainty
        url: https://brandefense.io/security-news/zerotier-controller-key-exposure-risk/
---

ZeroTier described the intrusion window, acknowledged uncertainty about hosted keys and gave network owners recovery steps beyond the vendor’s own server changes.
