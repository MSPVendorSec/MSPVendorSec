---
checked: 2026-12-30
question: How do we prove a client fleet has received and activated a browser update, and where will corporate
  contact exposures be reported?
request: An example of per-device version reporting, the release escalation path and a sample notice for a
  third-party business application.
cases:
  - event: 2025-08-06-google-crm-contacts
    title: Corporate CRM
    scope: Google confirmed that an attacker obtained business contact information from one corporate Salesforce
      instance. The data was associated with small and medium businesses.
    disclosure: The activity took place in June 2025. Google’s August update identified its own instance in a
      wider campaign.
    containment: Google cut off access, assessed the scope of the retrieval and began mitigation.
    recovery: Google said it finished sending notification emails on 8 Aug. This was a disclosure milestone,
      separate from cutting off access.
    follow_up: Google updated its campaign analysis and described the information taken. MSPs should alert
      relevant contacts to impersonation risks.
    gap: The public account does not identify every organisation represented in the affected records.
    sources:
      - label: Google Threat Intelligence Group, August 2025 update
        url: https://cloud.google.com/blog/topics/threat-intelligence/voice-phishing-data-extortion
      - label: BleepingComputer, 6 Aug 2025
        url: https://www.bleepingcomputer.com/news/security/google-suffers-data-breach-in-ongoing-salesforce-data-theft-attacks/
  - event: 2026-12-16-chromium-compositing
    title: Chromium graphics
    scope: CISA confirmed exploitation of a Chromium graphics issue for which Google had previously released a
      desktop Chrome update.
    disclosure: Google announced an update on 10 Apr 2024. CISA listed the issue on 16 Dec 2026.
    containment: Google published a fixed stable channel build and described a staged rollout.
    recovery: Check the version running on each device and the release history of other products embedding Chromium.
    follow_up: The later listing gives administrators a reason to revisit unsupported or frozen browser builds.
    gap: The gap between publication dates does not establish when exploitation began.
    sources:
      - label: CISA exploitation record for CVE-2024-3157
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2024-3157
      - label: Chrome desktop update, 10 Apr 2024
        url: https://chromereleases.googleblog.com/2024/04/stable-channel-update-for-desktop_10.html
  - event: 2026-11-10-chromium-xml
    title: Chromium XML
    scope: Google acknowledged attacks involving an XML processing issue in Chrome. The advisory concerns browser
      software.
    disclosure: The desktop release notice appeared on 9 Nov 2026. CISA listed the flaw on 10 Nov.
    containment: Google released an updated stable channel and flagged active exploitation.
    recovery: The MSP must verify the browser has relaunched into an updated version on each managed endpoint.
    follow_up: Reconcile third-party browser advisories against the same affected component.
    gap: An automatic update schedule does not prove every client device installed and activated the fix.
    sources:
      - label: CISA exploitation record for CVE-2026-125350
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-125350
      - label: Chrome desktop update, 9 Nov 2026
        url: https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html
---

Google’s browser updates identify affected components and rollout schedules. Its corporate CRM disclosure separately described data removed and completion of customer notification.
