---
checked: 2026-12-30
question: How soon will we receive the affected workspace IDs and time window needed to preserve client evidence?
request: A sample workspace notice, a log retention schedule and a list of external credentials that may have
  been present.
cases:
  - event: 2026-11-03-mistral-vibe-sandboxes
    title: Vibe workspaces
    scope: Reporting describes access to a subset of active hosted workspaces created on 3–4 Nov 2026. The
      affected contents varied by session.
    disclosure: TechRadar reported that customer notifications began on 24 Dec, several weeks after the November
      activity.
    containment: According to reporting on the notice, Mistral revoked the compromised system credentials and
      stopped the affected sandboxes.
    recovery: Customers were advised to replace secrets in external services. Closing a workspace does not
      invalidate those credentials.
    follow_up: Review repository and integration activity for the affected dates. Some short-lived log entries may
      have expired before notification.
    gap: The material reviewed does not establish precisely which files or credentials were accessed in each
      workspace.
    sources:
      - label: SecurityWeek reporting on the Vibe notice
        url: https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/
      - label: The Hacker News on dates and data uncertainty
        url: https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html
      - label: TechRadar on notification timing, 28 Dec 2026
        url: https://www.techradar.com/pro/security/we-cannot-confirm-precisely-what-data-was-present-mistral-reveals-security-incident-hit-ai-vibe-sandboxes
---

Reporting describes rapid containment but a later warning to users. That gap matters when an external service retains detailed logs for less time than the notification took.
