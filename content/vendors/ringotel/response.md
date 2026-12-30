---
checked: 2026-12-30
question: How are partners notified when a restored outage becomes a security investigation, and how can they
  identify sessions that need revocation?
request: A reseller notification example, per-organisation audit history and an inventory of provider and
  third-party credentials in scope.
cases:
  - event: 2026-11-20-ringotel-regional-disruption
    title: Regional outage
    scope: A multi-region outage was followed by a warning about potential unauthorised access to infrastructure
      and possible account or session exposure.
    disclosure: Ringotel opened the outage on 20 Nov 2026. On 21 Nov it reported all regions restored at 13:42 UTC
      and posted the security warning at 15:46 UTC.
    containment: The provider recommended precautionary password and API key changes, two-factor authentication
      and checks on messaging and CRM connections.
    recovery: The regional restoration notice concerned service availability. Operators still had to replace
      credentials and check accounts.
    follow_up: On 26 Nov Ringotel described the incident as largely contained and the service as operational.
    gap: The cited updates do not establish exactly what information was accessed, or which sessions were
      invalidated centrally.
    sources:
      - label: Ringotel outage and security status updates
        url: https://ringotelshell.statuspage.io/incidents/yy3z2qxl1zpc
---

Ringotel separated regional availability from possible account exposure. It expanded its recommendations to include credentials for connected services.
