---
checked: 2026-12-30
question: How will you tell each facility which integrations remain delayed and which transactions it must reconcile?
request: A downtime communications example, a component-level recovery timeline and evidence from an
  integration reconciliation exercise.
cases:
  - event: 2026-12-25-pointclickcare-senior-care
    title: Senior Care outage
    scope: Suspicious activity prompted a suspension of the hosted record service. PointClickCare later confirmed
      a security incident.
    disclosure: The status page advised facilities to activate downtime procedures at 2 pm Eastern on 25 Dec 2026.
      The provider confirmed the security incident on 26 Dec.
    containment: PointClickCare took the system offline and described security checks with external specialists
      before phased restoration.
    recovery: It reported partial access at 9:48 pm Eastern on 26 Dec and the primary platform back at 10:49 pm.
      Connected functions were restored in stages.
    follow_up: The provider marked the interruption resolved on 27 Dec after monitoring the primary systems.
    gap: The service timeline does not establish the extent of data access or whether all integrations had
      reconciled their queued work.
    sources:
      - label: PointClickCare service interruption and recovery timeline
        url: https://status.io/pages/incident/5294ba94eb31165352000040/6b2e45621c9a31195ed83157
      - label: Independent review of the recovery notices
        url: https://forethreat.com/news/pointclickcare-outage-dec-2026/
---

PointClickCare published a timeline from precautionary suspension through partial availability and monitoring. Its technical recovery checkpoints leave customer data impact as a separate question.
