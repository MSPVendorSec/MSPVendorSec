---
checked: 2026-12-30
question: How do you flag gateways that need replacement and track every affected client through cutover?
request: A sample device-level notification, a replacement service commitment and a signed-off recovery
  checklist for mail flow and connected accounts.
cases:
  - event: 2026-12-17-barracuda-december
    title: December ESG
    scope: Barracuda observed persistent unauthorised changes on a subset of gateways. Its December fix covered a
      separate issue from November.
    disclosure: CISA recorded exploitation on 17 Dec 2026. Barracuda added investigation indicators to its notice
      on 18 Dec.
    containment: Barracuda deployed an automatic fix and advised operators to restrict management access.
    recovery: Customers must confirm installation. Some older devices need a firmware upgrade before they can
      receive protection.
    follow_up: The vendor added evidence for investigating earlier activity. Apply that review to each managed gateway.
    gap: The published rollout does not confirm that every disconnected or older gateway received the fix.
    sources:
      - label: CISA exploitation record for CVE-2026-151754
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-151754
      - label: Barracuda ESG advisory for CVE-2026-151754
        url: https://trust.barracuda.com/security/cve-2026-151754
  - event: 2026-11-10-barracuda-november
    title: November appliances
    scope: Two issues affected different combinations of devices. Barracuda observed exploitation at a small
      number of organisations.
    disclosure: Barracuda published its notice on 2 Nov 2026, corrected an access requirement on 5 Nov and added
      observed activity on 9 Nov.
    containment: The company issued patches and told operators to check the firmware and patch status for each
      affected model.
    recovery: Clients should reconcile installed versions against the product table. The notice gives no
      fleet-wide completion date.
    follow_up: CISA listed both issues on 10 Nov. The corrected scope warranted a second review of earlier triage.
    gap: Which models were exposed before the correction, and what evidence is retained to check them?
    sources:
      - label: CISA exploitation record for CVE-2026-111560
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-111560
      - label: CISA exploitation record for CVE-2026-116606
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-116606
      - label: Barracuda appliance advisory for the November issues
        url: https://trust.barracuda.com/security/pre-authentication-authorization-bypass-command-injection
  - event: 2023-05-30-barracuda-esg-replacement
    title: ESG replacement
    scope: Barracuda traced attacks on customer mail gateways back to October 2022. An installed patch alone could
      not establish that a compromised gateway was safe.
    disclosure: The vendor received an alert on 18 May 2023, engaged Mandiant and identified the defect the
      following day. Its public findings are dated 30 May.
    containment: Barracuda applied a patch on 20 May and deployed additional containment measures on 21 May.
    recovery: In June it called for replacement of compromised appliances regardless of version and notified
      affected administrators in the interface.
    follow_up: It published findings for customer investigations and repeated its replacement guidance.
    gap: A device notice cannot confirm completion of replacement or recovery of downstream mail accounts.
    sources:
      - label: Barracuda ESG investigation, 30 May 2023 and subsequent updates
        url: https://trust.barracuda.com/security/esg-vulnerability
---

Barracuda used device notices and later called for replacement in 2023. Its 2026 bulletins separate automated patch delivery from checks that customers must complete.
