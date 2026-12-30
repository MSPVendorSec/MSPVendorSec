---
checked: 2026-12-30
question: How can partners verify a support contact and learn whether their registration or support records
  were accessed?
request: The support verification procedure, a sample access review and the notification checklist for a
  partner whose login was reset.
cases:
  - event: 2026-12-15-trend-micro-partner-portal
    title: Japan partner portal
    scope: Trend Micro linked the loss of registration and login data for some partners to one IIS server. It
      excluded its products, services and contracts from the stated impact.
    disclosure: The Japanese notice appeared on 15 Dec 2026. Its 17 Dec revision clarified the affected group in
      the title.
    containment: Trend Micro said it contained the activity and reset all affected passwords.
    recovery: The company advised partners to change reused passwords and watch for impersonation. It had found no
      confirmed sign-in using the disclosed data.
    follow_up: It reported individual outreach to affected partners and notifications to the relevant authorities.
    gap: Which records show whether active sessions or linked accounts also needed review?
    sources:
      - label: Trend Micro Japan notice to partners
        url: https://www.trendmicro.com/ja_jp/about/announce/announces-20261215-01.html
  - event: 2019-11-05-trend-micro-consumer-support
    title: Consumer support records
    scope: Trend Micro attributed the sale of consumer support data to an employee. Fraudulent callers used the
      information to impersonate support.
    disclosure: Customers reported calls in August 2019. Trend Micro said it confirmed the insider’s role in late
      October and disclosed the incident in early November.
    containment: Trend Micro dismissed the employee and worked with law enforcement.
    recovery: It warned home users about unsolicited calls. Information already sold could still support impersonation.
    follow_up: Trend Micro said its investigation found no improper access to business or government customer data
      in this case.
    gap: Which access reviews would identify improper copying of support records before customers report calls?
    sources:
      - label: BleepingComputer on Trend Micro’s disclosure, 6 Nov 2019
        url: https://www.bleepingcomputer.com/news/security/trendmicro-employee-sold-customer-info-to-tech-support-scammers/
      - label: Infosecurity Magazine, 7 Nov 2019
        url: https://www.infosecurity-magazine.com/news/trend-micro-employee-sells/
---

The company described password resets and individual notifications in Japan. In the consumer case, suspicious calls led it to trace misuse of support records to an employee.
