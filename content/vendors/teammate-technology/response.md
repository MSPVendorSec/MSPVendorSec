---
checked: 2026-12-30
question: How are changes queued during an API shutdown checked and replayed for each customer?
request: A sample provisioning reconciliation, a key rotation log and the final reason for outage with any
  follow-up actions.
cases:
  - event: 2026-12-12-teammate-provisioning
    title: Provisioning API and portals
    scope: Changes through the API and portals stopped. TeamMate said calls, messages and existing Teams
      integrations continued.
    disclosure: The 12 Dec 2026 timeline reported errors at 17:39 EST. At 23:23 it disclosed unauthorised access
      to a file containing system credentials.
    containment: TeamMate stopped the API, replaced its keys and reviewed the affected credentials.
    recovery: The 05:13 EST update on 13 Dec placed restoration at 00:56 EST. TeamMate said it had found no
      credential misuse.
    follow_up: TeamMate promised a reason for outage after its review. The cited timeline ends with service restoration.
    gap: What did the subsequent review establish about file access and provisioning requests during the
      interruption?
    sources:
      - label: TeamMate public timeline for the API and portals
        url: https://status.connecttoteams.com/incidents/1p1qjgcr5z5p
---

TeamMate differentiated the provisioning interruption from live calls. It published a restoration time and described the work on credentials while a fuller outage report was pending.
