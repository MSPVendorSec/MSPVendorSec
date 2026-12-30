---
checked: 2026-12-30
question: How do we restore a customer when we cannot trust the console or its usual administrator accounts?
request: A dated build inventory, a record of checks for earlier access and the last restore exercise
  conducted without the primary console.
cases:
  - event: 2026-12-16-veeam-service-provider-console
    title: Service Provider Console
    scope: Two issues affected earlier version 9 builds of the provider-operated management console.
    disclosure: Veeam published fixes on 4 Aug 2026. Canada’s Cyber Centre warned about exploitation in December
      and CISA listed both issues on 16 Dec.
    containment: Veeam addressed the pair together in version 9.3.0.35057. Providers could check both issues
      against one release.
    recovery: Verify every console’s build, then reconcile administrator access and changes to customer backup
      jobs over the exposure period.
    follow_up: The Canadian advisory added CISA’s listing in its second update. It does not identify affected tenants.
    gap: Which managed customers were reachable from each console while it was awaiting the fix?
    sources:
      - label: CISA exploitation record for CVE-2026-58072
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-58072
      - label: CISA exploitation record for CVE-2026-58073
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-58073
      - label: Veeam Service Provider Console bulletin KB4893
        url: https://www.veeam.com/kb4893
      - label: Canadian Centre for Cyber Security, 17 Dec 2026
        url: https://www.cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777
      - label: Field Effect on the Canadian warning
        url: https://fieldeffect.com/blog/veeam-service-provider-console-vulnerabilities
  - event: 2024-10-10-veeam-backup-replication-ransomware
    title: Backup server ransomware attacks
    scope: Responders observed attacks involving vulnerable customer-managed Backup & Replication installations.
    disclosure: The September 2024 security bulletin preceded October reporting on Akira and Fog ransomware activity.
    containment: Veeam provided a corrected build in the 12.2 release. The bulletin identifies affected versions.
    recovery: Sophos described stopping encryption in a later incident. Other operators still needed to establish
      whether their backup copies were usable.
    follow_up: Sophos linked further activity involving Frag ransomware to the same vulnerability.
    gap: Can an independent team confirm retention settings and demonstrate a clean restore without the affected
      server?
    sources:
      - label: Veeam security bulletin KB4649, Sep 2024
        url: https://www.veeam.com/kb4649
      - label: BleepingComputer on field observations, 10 Oct 2024
        url: https://www.bleepingcomputer.com/news/security/akira-and-fog-ransomware-now-exploiting-critical-veeam-rce-flaw/
      - label: Sophos response findings on further ransomware activity, 2024
        url: https://www.sophos.com/en-us/blog/veeam-exploit-seen-used-again-with-a-new-ransomware-frag
---

Veeam published release-specific fixes for the console and the backup server. Later government and responder reports show why an MSP needs evidence of when each installation actually changed.
