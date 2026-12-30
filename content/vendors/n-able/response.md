---
checked: 2026-12-30
question: When several fixes arrive in stages, how can we tell when each management server is safe to reconnect?
request: A sample incident update that lists remaining exposure, disabled features and verification steps for hosted servers, self-hosted servers and endpoint agents.
cases:
  - event: 2026-11-n-central-and-integrations
    title: N-central shutdown
    scope: Researchers reported exploitation of N-central servers. N-able took precautions across both hosted and self-managed deployments.
    disclosure: N-able said it had no advance notice of the 9 Nov 2026 publication. It advised customers to take servers offline that day.
    containment: N-able took hosted servers offline. It later restricted direct remote control and the Intune integration while it worked on further fixes.
    recovery: Hosted servers returned on 10 Nov with the first emergency fix. Remote control and Intune returned on 20 Nov.
    follow_up: N-able removed the legacy API on 16 Nov. On 18 Dec it said version 2026.4.2 completed remediation of the 9 Nov findings.
    gap: A server coming back online did not mean every feature or fix was ready. Customers still had to update agents and probes.
    sources:
      - label: N-able timeline and lessons, 24 Nov
        url: https://www.n-able.com/blog/zero-days-with-no-disclosure-window-what-happened-what-we-learned-and-what-it-means-for-responsible-disclosure
      - label: N-able release update, 18 Dec
        url: https://www.n-able.com/blog/continuing-to-strengthen-n-central-version-2026-4-2-now-generally-available
      - label: Independent reporting on exploitation
        url: https://thehackernews.com/2026/11/hackers-exploit-n-central-flaws-to.html
  - event: 2026-07-31-n-central-july-august
    title: N-central hotfixes
    scope: N-able detected exploitation in a customer environment. Sophos separately documented an intrusion at one organisation on 3 Aug.
    disclosure: N-able dates detection to 31 Jul 2026 and its first public guidance to 1 Aug.
    containment: On 2 Aug N-able issued a hotfix, applied hosted mitigations and contacted customers directly.
    recovery: On 6 Aug it found a related attack path, issued another fix, updated hosted protection and notified customers again.
    follow_up: The 10 Aug update gave a dated account of both releases and said a fuller root cause analysis would follow.
    gap: The cited timeline does not confirm whether every exposed customer installed both updates or investigated prior access.
    sources:
      - label: N-able timeline, 10 Aug
        url: https://www.n-able.com/blog/n-central-security-update-august-10-2026
      - label: Sophos investigation
        url: https://www.sophos.com/en-gb/blog/nable-ncentral-exploitation-results-in-rmm-tool-deployment
  - event: 2026-11-mail-assure-spamexperts
    title: Mail Assure
    scope: N-able confirmed access to one hosted Mail Assure and SpamExperts server. It said mail delivery and filtering continued.
    disclosure: Reporting describes an initial service explanation on 17 Nov 2026 and confirmation of unauthorised access on 18 Nov.
    containment: N-able disabled the management interface and APIs, fixed the vulnerability and monitored for further activity.
    recovery: N-able reported that it restored the dashboard and APIs on 21 Nov at 23:45 UTC and notified customers.
    follow_up: On 22 Nov it reported engaging independent investigators and said it was preparing a root cause analysis within two weeks.
    gap: We could not verify a public final report in the sources reviewed. Ask whether N-able shared one privately with customers.
    sources:
      - label: N-able incident update, 22 Nov
        url: https://www.n-able.com/blog/mail-assure-incident-update
      - label: BleepingComputer on the change in scope
        url: https://www.bleepingcomputer.com/news/microsoft/n-able-says-recent-security-breach-led-to-major-service-outage/
---

N-able documented when services returned and when later fixes closed remaining issues. Its staged updates show why buyers need a list of outstanding risks at each restart.
