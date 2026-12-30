---
checked: 2026-12-30
question: Which secrets do you replace centrally, and how will a customer know when all affected devices and
  integrations have been reviewed?
request: A tenant-specific inventory of exposed fields and a responsibility list for certificates, service
  accounts and device checks.
cases:
  - event: 2026-12-24-citrix-endpoint-management
    title: Device cloud service
    scope: Citrix said an attacker copied customer information from Endpoint Management on 24 Dec 2026. Data
      differed between tenants.
    disclosure: By 29 Dec the public notice and independent reporting described the exposed service and customer actions.
    containment: Citrix blocked the access path, isolated affected servers for analysis and replaced its own keys
      and credentials.
    recovery: It moved customers to rebuilt servers. It also asked customers to change their own potentially
      exposed secrets and examine managed devices.
    follow_up: Citrix described hardening and continuing monitoring. It recommended checks for all cloud
      customers, including those not contacted.
    gap: A rebuilt control plane cannot establish that every customer-owned credential has been replaced.
    sources:
      - label: Citrix incident notice and action list
        url: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
      - label: The Record on the extent of disclosure
        url: https://therecord.media/citrix-cyberattack-breach-cloud
  - event: 2018-10-13-citrix-internal-files
    title: Internal file theft
    scope: Citrix found intermittent access to internal documents between October 2018 and March 2019. The files
      included material used by its consulting practice.
    disclosure: Citrix said the FBI alerted it on 6 Mar 2019. It reported the conclusion of its investigation on 19 Jul.
    containment: Citrix engaged outside investigators, secured the network and monitored for further access.
    recovery: The technical investigation ended while document review continued. The disclosure does not describe
      a hosted service outage.
    follow_up: The July account described a review of potentially stolen files and further security improvements.
    gap: What evidence was provided to customers whose consulting records were in scope?
    sources:
      - label: Citrix initial notice, March 2019
        url: https://www.citrix.com/blogs/2019-03/citrix-investigating-unauthorized-access-to-internal-network
      - label: Citrix investigation findings, 19 Jul 2019
        url: https://www.citrix.com/blogs/2019-07/citrix-concludes-investigation-of-unauthorized-internal-network-access
  - event: 2025-07-10-citrix-netscaler-session-exposure
    title: NetScaler session exposure
    scope: A separate 2025 issue could expose session information on affected customer-operated NetScaler systems.
    disclosure: The 17 Jun bulletin preceded CISA’s exploitation listing on 10 Jul. The vendor updated its
      assessment on 11 Jul.
    containment: The company called for immediate upgrades on affected installations. The update covered specific
      gateway and authentication configurations.
    recovery: Its instructions address ending relevant sessions after every member of a cluster has been updated.
    follow_up: NetScaler published guidance for reviewing logs, explaining why exploitation does not prove a
      specific session was stolen.
    gap: How did the provider verify that every cluster member was updated before existing sessions were cleared?
    sources:
      - label: NetScaler security update, 26 Jun and 11 Jul 2025
        url: https://www.netscaler.com/blogs/2025-06/netscaler-critical-security-updates-for-cve-2025-6543-and-cve-2025-5777
      - label: NetScaler bulletin CTX693420, Jun 2025
        url: https://support.citrix.com/external/article/693420
      - label: NetScaler guidance on reviewing logs, Jul 2025
        url: https://www.netscaler.com/blogs/2025-07/evaluating-netscaler-logs-for-indicators-of-attempted-exploitation-of-cve-2025-5777
      - label: CISA exploitation record for CVE-2025-5777
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2025-5777
  - event: 2023-10-10-citrix-netscaler-session-theft
    title: Citrix Bleed
    scope: Mandiant linked unauthorised access to authenticated sessions taken from vulnerable NetScaler systems.
    disclosure: Citrix published the bulletin on 10 Oct 2023 and added exploitation information on 17 Oct.
      Investigators later dated attacks to August.
    containment: Citrix supplied corrected software. NetScaler advised owners to remove active and persistent
      sessions after upgrading.
    recovery: Mandiant saw earlier session data used after patching. Recovery checks therefore need to cover old
      sessions and activity in applications those sessions could reach.
    follow_up: The vendor added links to its investigation guidance and recorded a November correction to the
      alert email process.
    gap: Can the provider show when old sessions were invalidated and how access between disclosure and
      invalidation was reviewed?
    sources:
      - label: NetScaler bulletin CTX579459, 10 Oct 2023 and revisions
        url: https://support.citrix.com/external/article/CTX579459
      - label: Mandiant response guidance, 17 Oct 2023
        url: https://cloud.google.com/blog/topics/threat-intelligence/remediation-netscaler-adc-gateway-cve-2023-4966/
      - label: NetScaler investigation recommendations, Nov 2023
        url: https://www.netscaler.com/blogs/2023-11/netscaler-investigation-recommendations-for-cve-2023-4966
      - label: Mandiant investigation, 31 Oct 2023
        url: https://cloud.google.com/blog/topics/threat-intelligence/session-hijacking-citrix-cve-2023-4966
---

Citrix distinguished the cloud service rebuild from the secrets customers needed to replace. Its NetScaler guidance separately addressed software updates and sessions that might remain valid after patching.
