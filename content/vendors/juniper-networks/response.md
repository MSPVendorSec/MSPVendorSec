---
checked: 2026-12-30
question: Can an affected branch be independently rebuilt if its administrator credentials and its normal
  management route are untrusted?
request: A remote-site recovery test, the approved image source and an inventory of completed updates and
  credential changes.
cases:
  - event: 2026-11-25-juniper-session-smart
    title: Session Smart software
    scope: A defect in the Session Smart product family was exploited. The underlying advisory covers router and
      controller software.
    disclosure: Canada’s Cyber Centre published an advisory on 28 Oct 2026 and updated it when CISA listed
      exploitation on 25 Nov.
    containment: Juniper provided a bulletin identifying corrections. The Cyber Centre advised operators to review
      the releases and apply relevant updates.
    recovery: Validate each affected deployment and check for unauthorised changes made before the update.
    follow_up: The later exploitation listing is a reason to revisit the original patch decision.
    gap: The listing identifies no customer, affected site count or date of first intrusion.
    sources:
      - label: CISA exploitation record for CVE-2026-103406
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-103406
      - label: Canadian Centre for Cyber Security, AV26-1101
        url: https://www.cyber.gc.ca/en/alerts-advisories/juniper-networks-security-advisory-av26-1101
  - event: 2024-12-11-juniper-session-smart-mirai
    title: Router infections
    scope: Customers reported unusual activity on Session Smart routers. Reporting linked infections to devices
      that retained default credentials.
    disclosure: Juniper’s advisory, quoted by two publications, dated initial customer reports to 11 Dec 2024.
    containment: The vendor told operators to change default passwords and examine devices for signs of compromise.
    recovery: For an infected device Juniper recommended reimaging. Changing a password cannot reverse changes
      already made by an attacker.
    follow_up: The advice gives operators a basis for checking branch provisioning and clean rebuild capability.
    gap: The reports do not say how many routers were reimaged or how service at each branch was verified.
    sources:
      - label: BleepingComputer on Juniper’s warning, Dec 2024
        url: https://www.bleepingcomputer.com/news/security/juniper-warns-of-mirai-botnet-scanning-for-session-smart-routers/
      - label: The Record on affected routers, Dec 2024
        url: https://therecord.media/routers-with-default-passwords-mirai-malware-juniper
  - event: 2015-12-17-juniper-screenos-code
    title: Unauthorised ScreenOS code
    scope: An internal review at Juniper identified unauthorised code in ScreenOS on NetScreen firewalls.
    disclosure: Juniper disclosed corrected releases on 17 Dec 2015 through its security response channels and
      described the response in a securities filing.
    containment: Juniper made patched software available and began investigating the change.
    recovery: Operators needed to identify affected appliances and establish that each ran corrected software. The
      filing provides no per-customer completion evidence.
    follow_up: Juniper reported coordination with authorities and said it would issue material updates through its
      public channels.
    gap: Which historical product versions can the provider still trace to an approved release and a recorded
      upgrade?
    sources:
      - label: Juniper disclosure to the SEC, Dec 2015
        url: https://www.sec.gov/Archives/edgar/data/1043604/000119312515409739/d101404d8k.htm
      - label: Ars Technica on Juniper’s statement, 17 Dec 2015
        url: https://arstechnica.com/information-technology/2015/12/unauthorized-code-in-juniper-firewalls-decrypts-encrypted-vpn-traffic/
---

Juniper’s earlier incident guidance distinguished prevention from recovery of an infected router. The later software case calls for checking the update history on both routers and their managers.
