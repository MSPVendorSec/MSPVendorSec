---
checked: 2026-12-30
question: After a management server incident, how do you establish whether the devices it manages need a
  separate investigation?
request: A device-to-manager inventory, a verified restoration procedure and evidence that credentials shared
  with clients have been replaced.
cases:
  - event: 2026-12-10-fortimanager-access
    title: FortiManager
    scope: Fortinet confirmed attacks on FortiManager. The notice also identifies affected FortiAnalyzer versions,
      without establishing attacks on every listed edition.
    disclosure: Fortinet issued FG-IR-26-290 on 9 Dec 2026. CISA and California’s cyber centre flagged the issue
      on 10 Dec.
    containment: The guidance covered software updates and temporary restrictions on management access while
      upgrades were pending.
    recovery: Fortinet advised reviewing affected systems and changing sensitive credentials for managed devices
      where compromise was suspected.
    follow_up: Review the downstream estate with each client. Recovery of the manager alone cannot verify the
      state of managed firewalls.
    gap: Which managed credentials could have been accessed, and what evidence can an MSP retrieve after
      rebuilding?
    sources:
      - label: CISA exploitation record for CVE-2026-147577
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-147577
      - label: Fortinet FortiManager advisory FG-IR-26-290
        url: https://www.fortiguard.com/psirt/FG-IR-26-290
      - label: California cyber centre advisory, 10 Dec 2026
        url: https://www.caloes.ca.gov/wp-content/uploads/CSIC_Cyber_Advisory_Remote-Code-Execution-Vulnerability-in-Fortinet-FortiManager-and-FortiAnalyzer.pdf
  - event: 2026-12-16-fortiweb-administration
    title: FortiWeb
    scope: Attackers targeted administrative access to FortiWeb appliances. The issue was independent of the
      FortiManager case.
    disclosure: Fortinet issued its advisory on 9 Dec 2026 and revised affected versions on 14 Dec. CISA listed
      exploitation on 16 Dec.
    containment: Fortinet provided corrective releases by software branch. Verify the deployed firmware against
      the revised list.
    recovery: Review earlier administrative activity as well as the installed version before closing an affected
      client’s case.
    follow_up: Fortinet changed its own exploitation flag on 18 Dec. Reopen assessments based on the original
      publication.
    gap: The public timeline does not date first exploitation or name the affected deployments.
    sources:
      - label: CISA exploitation record for CVE-2026-142383
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-142383
      - label: Fortinet FortiWeb advisory FG-IR-26-280
        url: https://www.fortiguard.com/psirt/FG-IR-26-280
  - event: 2024-09-12-fortinet-shared-files
    title: Shared file incident
    scope: An individual accessed files in a third-party cloud drive used by Fortinet. Fortinet put the affected
      share of its customer base below 0.3%.
    disclosure: Fortinet published the incident account on 12 Sep 2024 and said it communicated with relevant
      customers directly.
    containment: The company reported an investigation and action to protect customers. It gave few details of the
      access revocation steps.
    recovery: It found no impact to products or operations and no evidence of access to other Fortinet resources.
    follow_up: Fortinet said it supported customer mitigation. No customer-by-customer completion record was made
      public.
    gap: Which client-specific documents were taken and how did Fortinet confirm that their original permissions
      were appropriate?
    sources:
      - label: Fortinet statement, 12 Sep 2024
        url: https://www.fortinet.com/blog/business-and-technology/notice-of-recent-security-incident
  - event: 2024-10-23-fortinet-fortimanager-configuration-theft
    title: FortiManager configuration theft
    scope: Intruders took information about managed firewalls from FortiManager. One management server could hold
      configuration records for several clients.
    disclosure: Mandiant’s 23 Oct 2024 investigation with Fortinet placed activity as early as 27 Jun.
    containment: Fortinet supplied fixed releases and advised customers to replace credentials associated with
      managed devices.
    recovery: Its guidance described checking configurations before reuse and retaining an isolated copy for
      comparison during recovery.
    follow_up: The investigators found no evidence of subsequent access using the stolen configurations in the
      environments discussed. That assessment has a limited scope.
    gap: Which downstream credentials and configurations were changed or checked for every affected client?
    sources:
      - label: Fortinet advisory and recovery guidance FG-IR-24-423, Oct 2024
        url: https://www.fortiguard.com/psirt/FG-IR-24-423
      - label: Mandiant investigation, 23 Oct 2024
        url: https://cloud.google.com/blog/topics/threat-intelligence/fortimanager-zero-day-exploitation-cve-2024-47575
---

Fortinet revised the FortiWeb record after publication and advised FortiManager customers to consider credentials on managed devices. It assessed its own cloud file incident separately.
