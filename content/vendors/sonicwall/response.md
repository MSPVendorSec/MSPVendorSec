---
checked: 2026-12-30
question: How will we reconcile a revised list of affected backups with live, replaced and retired firewalls?
request: A sample per-customer backup inventory, proof of credential replacement and the record of an
  independent configuration review.
cases:
  - event: 2026-12-28-sonicwall-sma1000
    title: SMA 1000 management access
    scope: The issue affected administration of customer-operated remote access appliances.
    disclosure: SonicWall described suspected attempts on 17 Dec 2026. CISA listed known exploitation on 28 Dec.
    containment: SonicWall urged administrators to move affected appliances to the corrected firmware.
    recovery: Operators can verify the installed release and compare administrative settings against a trusted
      baseline.
    follow_up: The later CISA listing establishes exploitation in the field. It provides no affected customer count.
    gap: How will the MSP identify changes made before each device was updated?
    sources:
      - label: CISA exploitation record for CVE-2026-152654
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-152654
      - label: SonicWall SMA 1000 advisory SNWLID-2026-0024
        url: https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024
  - event: 2025-09-17-sonicwall-cloud-backups
    title: Firewall backup access
    scope: An unauthorised party accessed firewall configuration backups in a SonicWall cloud environment.
    disclosure: SonicWall published a notice on 17 Sep 2025 and revised the scope on 8 Oct after working with Mandiant.
    containment: SonicWall reported completing Mandiant’s immediate remediation recommendations and notified partners.
    recovery: Customers had to act on the final list of affected files and update credentials. SonicWall supplied
      an offline assessment and reset tool.
    follow_up: The vendor updated its instructions to explain who had to carry out the changes and described
      further hardening work.
    gap: Who checks for old backups of devices that no longer appear in the live fleet?
    sources:
      - label: SonicWall backup notice and revisions, Sep–Oct 2025
        url: https://www.sonicwall.com/support/notices/mysonicwall-cloud-backup-file-incident/kA1VN0000000RoD0AU
      - label: SonicWall investigation with Mandiant, Oct 2025
        url: https://www.sonicwall.com/it-it/blog/cloud-backup-security-incident-investigation-complete-and-strengthened-cyber-resilience
      - label: SonicWall credential recovery tools
        url: https://www.sonicwall.com/support/knowledge-base/kA1VN0000000RoD0AU
---

SonicWall revised the backup incident scope after outside investigation and supplied credential recovery tools. The SMA advisory gave an upgrade path before CISA listed exploitation.
