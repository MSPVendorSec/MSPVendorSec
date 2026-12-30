---
checked: 2026-12-30
question: Can you show which client automations use an intermediary and how missed events are recovered?
request: An integration dependency register, confirmation of grants reviewed after the outage and a sample
  replay or reconciliation report.
cases:
  - event: 2026-12-02-pipedream-workspaces
    title: Pipedream dependency
    scope: The Pipedream shutdown interrupted some Viktor integrations. The high severity belongs to the upstream
      incident. Viktor reported no known security impact to its users.
    disclosure: On 4 Dec 2026 Viktor identified the supplier dependency and said the rest of its service was operating.
    containment: Pipedream suspended the affected service. Viktor explained which direct connections could still
      be reconnected and relayed the supplier’s scope assessment.
    recovery: After Connect returned, Viktor reported Pipedream integrations working again at 09:42 UTC on 11 Dec,
      with exceptions.
    follow_up: The closing notice still identified unavailable apps and automations triggered by events. Customers
      were asked to reconnect failed links where possible.
    gap: When did each outstanding trigger recover, and could the customer account for events missed during the
      interruption?
    sources:
      - label: Pipedream incident updates and recovery timeline
        url: https://status.pipedream.com/incidents/b0z0nrj3gdk9
      - label: Viktor status report on the dependent integrations
        url: https://status.getviktor.com/incident/1145632
---

Viktor identified the supplier, explained which integrations could reconnect and reported remaining limitations even when the incident status changed to resolved.
