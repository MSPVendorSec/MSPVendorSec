---
checked: 2026-12-30
question: How will we know which client systems are protected again after your service returns?
request: A sample recovery report showing each tenant’s last successful job, first verified job after recovery and any unresolved gaps.
cases:
  - event: 2024-02-screenconnect-february-intrusions
    title: ScreenConnect
    scope: Attackers compromised unpatched, self-hosted remote support servers. ConnectWise managed the cloud fix separately.
    disclosure: A researcher reported the flaws on 13 Feb 2024. ConnectWise validated them on 14 Feb and published its bulletin on 19 Feb.
    containment: ConnectWise says it mitigated hosted instances within 48 hours of validation. Self-hosted partners had to act themselves.
    recovery: The on-premises update shipped on 19 Feb. On 20 Feb the vendor added signs of suspicious activity for partners to check.
    follow_up: On 27 Feb it clarified the patch options for partners without active maintenance. Mandiant also published a recovery guide.
    gap: Patch availability tells us little about how many self-hosted servers partners checked for earlier compromise.
    sources:
      - label: ConnectWise bulletin and updates
        url: https://www.connectwise.com/company/trust/security-bulletins/connectwise-screenconnect-23.9.8
      - label: Mandiant recovery guidance
        url: https://cloud.google.com/blog/topics/threat-intelligence/connectwise-screenconnect-hardening-remediation
  - event: 2026-10-16-skykick-application-identities
    title: Cloud Backup
    scope: Unauthorised use of application credentials exposed Microsoft 365 tenants to risk. Huntress observed successful sign-ins at some tenants.
    disclosure: ConnectWise dates discovery to 14 Oct 2026. Its public advisory started on 16 Oct at 17:47 UTC.
    containment: It suspended Cloud Backup and related services, then introduced a new backup application with stronger identity controls.
    recovery: ConnectWise reported all four restoration phases complete on 19 Nov. Partners still had to reconnect each tenant and verify a fresh backup.
    follow_up: The vendor explained how to identify gaps between snapshots and offered technical sessions on restoring access.
    gap: The service restoration date cannot establish what happened in each live tenant or when each backup resumed.
    sources:
      - label: ConnectWise Cloud Backup updates, 16 Oct to 19 Nov
        url: https://www.connectwise.com/company/trust/advisories
      - label: Huntress tenant investigation
        url: https://www.huntress.com/blog/vendor-credential-enables-unauthorized-access
  - event: 2026-12-26-australia-portal
    title: Australia portal
    scope: ConnectWise investigated suspicious activity involving a database backup with encrypted integration keys for some Australian partners.
    disclosure: The 26 Dec 2026 notice at 23:10 UTC explained the precautionary outage while the investigation continued.
    containment: ConnectWise took the regional portal offline, repaired the database and reset a limited set of PSA integration keys.
    recovery: The 27 Dec update at 14:55 UTC reported service restored. ConnectWise said it was contacting partners who needed to reconnect.
    follow_up: The update narrowed the scope to Australia, linked setup guidance and reported no evidence of downstream impact.
    gap: The two notices establish an update interval. They do not establish when ConnectWise first detected the activity.
    sources:
      - label: ConnectWise Australia notices, 26 and 27 Dec
        url: https://www.connectwise.com/company/trust/advisories
---

ConnectWise gave partners separate recovery steps for hosted and self-managed systems. Its backup guidance went further by asking partners to verify a new snapshot for every tenant.
