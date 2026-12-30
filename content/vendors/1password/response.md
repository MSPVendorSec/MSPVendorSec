---
checked: 2026-12-30
question: Can you tell us which tenant records were accessed separately from any access to encrypted vaults?
request: A sample organisation-specific exposure notice, a log retention statement and evidence of independent
  release approval.
cases:
  - event: 2026-11-19-1password-backend
    title: Backend release
    scope: An unauthorised release reached a US backend. An intruder copied some account data. 1Password found no
      vault downloads.
    disclosure: The company updated its initial notice through 1 Dec 2026 and issued a root cause report on 17 Dec.
    containment: On 19 Nov responders rolled back the release after 24 minutes, suspended deployments and rotated
      credentials.
    recovery: The rollback stopped the malicious service. By 1 Dec the company said it had notified affected
      customers and warned about phishing.
    follow_up: The report described tighter release controls and monitoring for repository and environment changes.
    gap: A rollback time cannot show which individual account details left a client’s environment. Ask for the
      tenant notice.
    sources:
      - label: 1Password root cause and remediation report
        url: https://1password.com/blog/security-incident-root-cause-remediation-nov-2026
      - label: 1Password initial public notice
        url: https://1password.com/blog/update-on-nov-2026-security-incident
  - event: 2023-09-29-1password-okta-support
    title: Okta support incident
    scope: An attacker reached the Okta tenant used for 1Password staff applications. The investigation found no
      compromise of customer data.
    disclosure: 1Password detected activity on 29 Sep 2023, confirmed the link to Okta on 20 Oct and published its
      account on 23 Oct.
    containment: 1Password terminated the activity and investigated with the identity provider.
    recovery: The investigation found no effect on sensitive user systems. The report gives no customer restore
      milestone.
    follow_up: Additional Okta logs led 1Password to revise its report on 25 Oct.
    gap: How long would support-session evidence remain available to a customer during a similar review?
    sources:
      - label: 1Password incident report, 23 Oct 2023, updated 25 Oct
        url: https://1password.com/blog/okta-incident
---

The November review separates the 24-minute rollback from completion of customer notification. The earlier Okta report changed when more logs arrived.
