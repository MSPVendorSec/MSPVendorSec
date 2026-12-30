---
checked: 2026-12-30
question: If you retire an integration service during recovery, what can we export and what needs rebuilding
  in another environment?
request: A recent workflow export, a restoration test, the inventory of delegated grants and a list of
  integrations with unresolved exceptions.
cases:
  - event: 2026-12-02-pipedream-workspaces
    title: Workspaces and keys
    scope: Pipedream reported access to development code followed by intrusion into some customer workspaces. The
      attacker took static keys and called external systems.
    disclosure: It detected activity on 2 and 3 Dec 2026 and described a precautionary shutdown on 4 Dec. Public
      status updates separate these events.
    containment: Responders removed known access, fixed two issues and revoked Connect client secrets and user API
      keys as a precaution.
    recovery: Connect returned on 10 Dec. Customers using a client secret needed to replace it. Several
      integrations still required attention.
    follow_up: On 18 Dec Pipedream restored export access and retired Workflows ahead of its planned March 2027
      end date. Customers had to migrate execution elsewhere.
    gap: Which connected services received unauthorised calls, and which client automations have been tested on a
      replacement service?
    sources:
      - label: Pipedream incident updates and recovery timeline
        url: https://status.pipedream.com/incidents/b0z0nrj3gdk9
      - label: Viktor status report on the dependent integrations
        url: https://status.getviktor.com/incident/1145632
---

Pipedream provided an incident sequence and different instructions by authentication method. It restored Connect but brought forward the end of Workflows, requiring a separate continuity plan.
