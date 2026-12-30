---
checked: 2026-12-30
question: How will you find storage appliances that missed a security update and verify an independent restore?
request: A customer-level firmware inventory, an exception list for unsupported systems and results of the
  latest isolated restore test.
cases:
  - event: 2026-11-18-synology-storage
    title: DSM and BeeStation OS
    scope: The product advisory identifies a shared issue in operating systems installed on Synology storage
      devices.
    disclosure: Synology published its advisory on 5 Nov 2024 and updated it on 28 Mar 2025. CISA listed
      exploitation on 18 Nov 2026.
    containment: The vendor identified corrected versions by software branch. Administrators can match each device
      to the relevant fix.
    recovery: Checking the new version confirms patching. Assessing earlier access requires a separate review of
      the device and its data.
    follow_up: The CISA listing changes the evidence for exploitation. The date of the first attack remains unclear.
    gap: How does the provider find devices outside central management or still on an old branch?
    sources:
      - label: CISA exploitation record for CVE-2024-10441
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2024-10441
      - label: Synology advisory SA-24:20
        url: https://www.synology.com/en-us/security/advisory/Synology_SA_24_20
  - event: 2014-08-06-synology-synolocker
    title: SynoLocker ransomware
    scope: Ransomware encrypted files on NAS devices running older DSM versions.
    disclosure: Synology’s 6 Aug 2014 notice traced the attacks to a problem patched in December 2013.
    containment: Synology advised affected users to shut down devices showing symptoms and contact support to
      limit further encryption.
    recovery: The notice directed unaffected owners to update. It offered no guarantee that previously encrypted
      files could be restored.
    follow_up: The company asked users to escalate suspicious behaviour even after an upgrade.
    gap: When did the MSP last restore data without relying on the affected storage appliance?
    sources:
      - label: Synology SynoLocker notice, 6 Aug 2014
        url: https://www.synology.com/en-global/company/news/article/Synology_Encourages_Users_to_Update_as_SynoLocker_Ransomware_Affects_Older_DSM_Versions/company/company/company/support/security_hotfix_dsm_4_3_3810_update_3
---

In both cases a fix was available before the cited public evidence of attacks. Synology gave different instructions for already affected devices and systems needing preventive updates.
