---
checked: 2026-12-30
question: If the management platform goes offline, how will you help us restore client services safely?
request: A recent recovery exercise with an out-of-band contact plan, restart criteria and separate results for hosted and self-managed customers.
cases:
  - event: 2021-07-02-kaseya-vsa-ransomware
    title: VSA ransomware
    scope: Ransomware spread through on-premises VSA servers. Kaseya reported fewer than 60 direct customers and fewer than 1,500 downstream businesses affected.
    disclosure: On 2 Jul 2021, Kaseya received customer reports and warned on-premises users to shut VSA down. DIVD had first contacted Kaseya about vulnerabilities in April.
    containment: Kaseya also took its hosted service offline as a precaution and engaged Mandiant. It reported no evidence of SaaS customer compromise.
    recovery: It released a detection tool on 3 Jul and a server patch on 11 Jul. Kaseya reported all SaaS customers back online on 12 Jul.
    follow_up: Kaseya published restart instructions and on 22 Jul announced a decryption tool and recovery support with Emsisoft.
    gap: The SaaS restoration milestone gives no completion date for recovery at the downstream businesses hit by ransomware.
    sources:
      - label: Kaseya incident overview
        url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403584098961-Incident-Overview-Technical-Details
      - label: Kaseya recovery timeline
        url: https://helpdesk.kaseya.com/hc/en-gb/articles/4403440684689-Important-Notice-August-4th-2021
      - label: DIVD disclosure history
        url: https://www.divd.nl/newsroom/articles/case-kaseya/
  - event: 2026-12-25-mspbots-integrations
    title: MSPbots access
    scope: Attackers used permissions partners had granted to MSPbots. Kaseya responded as a connected supplier.
    disclosure: A Kaseya advisory dated 26 Dec 2026 addressed both current and former users of the integration.
    containment: Kaseya said it disabled MSPbots access to its products and blocked associated network addresses.
    recovery: It warned of reporting interruptions and asked partners to keep the connection disabled until MSPbots confirmed it was safe.
    follow_up: The advisory covered credential rotation, preservation of logs and checks across reachable client environments.
    gap: The advisory does not confirm when each partner could reconnect or whether each customer completed those checks.
    sources:
      - label: Kaseya security advisory
        url: https://status.kaseya.com/incidents/6x02m7929zfy
      - label: MSPbots incident update
        url: https://www.mspbots.ai/status
  - event: 2026-12-26-rewst-classic-us
    title: Rewst integration
    scope: Rewst reported unauthorised access in its US Classic service. Kaseya advised partners who stored integration credentials there.
    disclosure: Rewst posted on 26 Dec 2026. Kaseya published its integration advisory on 28 Dec.
    containment: Kaseya advised partners to rotate keys and credentials, including stored secrets, and remove unnecessary access.
    recovery: Rewst reported service restored on 26 Dec. Partners still needed to review their integrations and activity logs.
    follow_up: Kaseya linked the original Rewst notice and gave partners a support route for the investigation.
    gap: The Kaseya advisory leaves tenant-level exposure and completion of credential rotation unverified.
    sources:
      - label: Kaseya integration advisory
        url: https://status.kaseya.com/incidents/nclttjw5jt2y
      - label: Rewst Classic US incident log
        url: https://status-us.rewst.io/history/fd4f7ee563a73795
---

Kaseya documented the VSA shutdown, staged restart and help for ransomware victims. In later third-party incidents it distinguished access it blocked itself from credentials partners needed to rotate.
