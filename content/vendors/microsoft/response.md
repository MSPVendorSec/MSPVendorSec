---
checked: 2026-12-30
question: What investigation data can we obtain for each tenant, including tenants on lower licence tiers,
  after a provider-side incident?
request: An example of tenant-specific notification, the log retention and licence matrix, and a documented
  escalation route for cross-tenant investigations.
cases:
  - event: 2023-05-15-microsoft-exchange-online-mail
    title: Exchange Online
    scope: A threat actor accessed customer mail using forged tokens. Microsoft initially identified about 25
      organisations.
    disclosure: Activity began on 15 May 2023. Microsoft began investigating after a customer report on 16 Jun and
      published on 11 Jul.
    containment: Microsoft invalidated the signing key and blocked the unauthorised access path.
    recovery: Microsoft said its telemetry showed the activity had stopped and that customers did not need to
      implement its platform fix. Customers still needed to assess mailbox access.
    follow_up: The Cyber Safety Review Board criticised Microsoft’s security culture and described gaps in the
      historical logs available to affected customers.
    gap: Could each tenant reconstruct historical mailbox access with the logs available under its licence at the
      time?
    sources:
      - label: Microsoft Security Response Center, 11 Jul 2023
        url: https://www.microsoft.com/en-us/msrc/blog/2023/07/microsoft-mitigates-china-based-threat-actor-storm-0558-targeting-of-customer-email/
      - label: Microsoft investigation, 14 Jul 2023
        url: https://www.microsoft.com/en-us/security/blog/2023/07/14/analysis-of-storm-0558-techniques-for-unauthorized-email-access/
      - label: Cyber Safety Review Board report on the 2023 intrusion
        url: https://www.cisa.gov/sites/default/files/2025-03/CSRBReviewOfTheSummer2023MEOIntrusion508.pdf
  - event: 2024-01-19-microsoft-corporate-mail
    title: Corporate email
    scope: Midnight Blizzard accessed Microsoft corporate mailboxes. A later update identified access to some
      internal systems and source code repositories.
    disclosure: Microsoft detected the intrusion on 12 Jan 2024 and published on 19 Jan. It revised the impact
      assessment on 8 Mar.
    containment: Responders disrupted access and investigated the compromised accounts. Microsoft began looking
      for secrets contained in stolen email.
    recovery: Microsoft said it was reaching out to customers whose shared secrets needed action. Its March update
      found no evidence of customer-facing system compromise.
    follow_up: The expanded March disclosure showed that the investigation continued after initial containment.
    gap: How did Microsoft track replacement of each customer secret found during the later review?
    sources:
      - label: Microsoft initial response, 19 Jan 2024
        url: https://www.microsoft.com/en-us/msrc/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard
      - label: Microsoft impact update, 8 Mar 2024
        url: https://www.microsoft.com/en-us/msrc/blog/2024/03/update-on-microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/
  - event: 2026-12-04-azure-api-management
    title: API Management
    scope: Attackers exploited an issue in Azure API Management Classic. Previously exposed credentials could
      remain valid after Microsoft’s fix.
    disclosure: Microsoft dated remediation to 19 Nov 2026 and referred customers to a 24 Nov Service Health
      message. CISA listed the issue on 4 Dec.
    containment: Microsoft corrected the platform issue. Administrators needed to review the notice against their
      affected services.
    recovery: Replace potentially exposed secrets and confirm that connected applications use the replacements.
      Verify the old credentials have stopped working.
    follow_up: Review downstream access during the possible exposure period. The November fix alone did not
      invalidate secrets.
    gap: Which credentials were accessible in each affected instance, and how can customers establish whether they
      were used?
    sources:
      - label: CISA exploitation record for CVE-2026-139934
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-139934
      - label: Microsoft API Management update, CVE-2026-139934
        url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934
  - event: 2026-12-07-exchange-outlook-web
    title: Exchange on the web
    scope: The exposure concerned browser access to customer-operated Exchange Server. The desktop Outlook issue
      has a different remediation path.
    disclosure: The Exchange team disclosed the issue on 6 Dec 2026. CISA listed exploitation on 7 Dec.
    containment: Microsoft provided automatic mitigation for eligible updated Exchange SE installations with its
      emergency service enabled.
    recovery: Verify that the mitigation actually applied on each server and follow the supported update path for
      the installed build.
    follow_up: Administrators need to track exceptions such as older servers and installations without automatic
      mitigation.
    gap: What evidence is available for activity before the control reached each server?
    sources:
      - label: CISA exploitation record for CVE-2026-145693
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145693
      - label: Microsoft Exchange on the web update, CVE-2026-145693
        url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
      - label: Exchange Team guidance
        url: https://techcommunity.microsoft.com/blog/exchange/addressing-the-exchange-server-december-2026-vulnerability-cve-2026-145693/4579588
  - event: 2026-12-09-aspnet-nemesiis
    title: ASP.NET runtime
    scope: Microsoft reported attacks against internet-facing applications. The affected runtime was distinct from
      a separate IIS issue.
    disclosure: Microsoft issued the .NET Framework update on 8 Dec 2026. CISA listed exploitation on 9 Dec and
      Microsoft published further analysis on 11 Dec.
    containment: The vendor provided updates and guidance for identifying and containing previously affected hosts.
    recovery: Operators need to investigate server integrity before returning affected applications to service. An
      installed fix alone cannot rule out earlier activity.
    follow_up: On 15 Dec Microsoft updated its guidance after observing automated spread.
    gap: Which externally exposed applications were running the affected runtime before the update?
    sources:
      - label: CISA exploitation record for CVE-2026-142748
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-142748
      - label: Microsoft ASP.NET runtime update, CVE-2026-142748
        url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
      - label: Microsoft response to IIS and .NET exploitation
        url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
      - label: Trend Micro account of its own response
        url: https://www.trendmicro.com/ja_jp/about/announce/announces-20261215-01.html
  - event: 2026-12-10-iis-access
    title: IIS access controls
    scope: An IIS access-control issue affected Windows web servers. Microsoft documented attacks involving
      multiple components.
    disclosure: Microsoft released an out-of-band Windows update on 10 Dec 2026 and published further guidance on 11 Dec.
    containment: The company instructed administrators to apply the Windows and .NET corrections separately.
    recovery: Verify both updates on the relevant servers and check the logs for activity before patching.
    follow_up: The later guidance added detection and investigation recommendations for the broader campaign.
    gap: How did the operator verify that every site was covered, including sites sharing an application host?
    sources:
      - label: CISA exploitation record for CVE-2026-105519
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-105519
      - label: Microsoft IIS access controls update, CVE-2026-105519
        url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
      - label: Microsoft response to IIS and .NET exploitation
        url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
  - event: 2026-12-16-windows-http-memory
    title: Windows HTTP stack
    scope: CISA recorded exploitation of an information-disclosure issue in the Windows HTTP stack. Other web
      server defects have separate records.
    disclosure: Microsoft published a security update in December 2026. CISA added this issue on 16 Dec.
    containment: Microsoft identified affected builds and provided corrective updates.
    recovery: Confirm the effective build on each server and consider whether exposed information could affect
      connected services.
    follow_up: Check this fix independently of the IIS and .NET updates from the same month.
    gap: The public entry cannot establish which servers actually disclosed information or what was retrieved.
    sources:
      - label: CISA exploitation record for CVE-2026-145705
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-145705
      - label: Microsoft Windows HTTP stack update, CVE-2026-145705
        url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145705
      - label: Microsoft response to IIS and .NET exploitation
        url: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-Microsoft-defender-guidance/
  - event: 2026-11-10-outlook-impersonation
    title: Outlook client
    scope: A spoofing issue affected content presented in Microsoft Outlook. The case concerns the installed client.
    disclosure: CISA listed the issue on 10 Nov 2026. Microsoft’s update guide identifies affected releases.
    containment: Microsoft published software corrections. Administrators need to match installed clients to their
      update channels.
    recovery: Verify the resulting build and investigate reports from users who interacted with suspicious content
      before the fix.
    follow_up: Assess endpoint coverage separately from the later server-side Outlook on the web notice.
    gap: Neither the public entry nor release guidance lists affected customer mailboxes.
    sources:
      - label: CISA exploitation record for CVE-2026-124194
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-124194
      - label: Microsoft Outlook client update, CVE-2026-124194
        url: https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194
  - event: 2026-11-microsoft-365-rogue-registrations
    title: Device registrations
    scope: Huntress observed 468 unauthorised device registrations associated with 326 identities in November
      2026. Attackers abused customer sessions.
    disclosure: The figures come from Huntress telemetry. They are not a global Microsoft impact estimate.
    containment: Huntress advised removing unauthorised device registrations. Resetting the user password alone
      could leave access in place.
    recovery: Inspect each affected identity, remove untrusted registrations and verify sign-ins after
      remediation. These are actions for the tenant operator.
    follow_up: The report supports reviewing device enrolment controls. It does not establish a central Microsoft
      service breach.
    gap: The report does not establish how many customers completed a full review or received separate Microsoft
      notices.
    sources:
      - label: Huntress findings on the device registration campaign
        url: https://www.huntress.com/blog/device-code-phishing-m365-registrations
---

Microsoft’s incident notices distinguish platform actions from tenant tasks. An independent review of the 2023 mail intrusion found weaknesses in security practices and limits on historical evidence available to some customers.
