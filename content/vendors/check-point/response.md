---
checked: 2026-12-30
question: When a hotfix covers multiple issues, how do we identify clients that need a retrospective investigation?
request: A machine-readable inventory of gateway and management versions, an alert history and a sample
  investigation report.
cases:
  - event: 2026-11-13-check-point-gaia
    title: Gaia privilege change
    scope: Check Point observed exploitation on certain Gaia installations. Its affected set includes management
      and logging roles as well as gateways.
    disclosure: Check Point published its advisory on 12 Nov 2026. CISA listed the exploited issue the next day.
    containment: The vendor recommended a new hotfix bundle and described a temporary restriction for operators
      able to give up the affected function.
    recovery: Validate the installed fix and review administrative changes on affected systems before declaring
      them recovered.
    follow_up: Separate the exploitation warning from the additional issues fixed in the same bundle.
    gap: The public notice does not list which managed environments experienced unauthorised changes.
    sources:
      - label: CISA exploitation record for CVE-2026-123039
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-123039
      - label: Check Point public community security advisory
        url: https://community.checkpoint.com/t5/General-Topics/ACTION-REQUIRED-Security-Advisory-Three-Vulnerabilities-Fixed-in/td-p/284887
  - event: 2024-05-24-check-point-remote-access
    title: Remote access
    scope: Check Point investigated login attempts against customer remote-access environments and identified a
      gateway disclosure issue.
    disclosure: The company reported observing attempts by 24 May 2024. It gave initial guidance on 27 May and
      announced a fix on 28 May.
    containment: It addressed exposure from older local accounts and required installation of the gateway fix.
    recovery: Administrators needed to verify both gateway updates and local account settings. The vendor did not
      publish a customer-by-customer recovery date.
    follow_up: The updated notice explained how customer reports changed the investigation.
    gap: Disabling a legacy account alone cannot establish whether information was already accessed.
    sources:
      - label: Check Point VPN response, May and June 2024
        url: https://blog.checkpoint.com/security/enhance-your-vpn-security-posture/
      - label: CISA confirms exploitation of CVE-2024-24919
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2024-24919
---

In 2024 Check Point revised its advice after investigating customer reports. Its 2026 warning separates an exploited issue from two others in a single update.
