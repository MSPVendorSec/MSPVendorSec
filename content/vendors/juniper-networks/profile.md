---
selection: incident
entity: Juniper Networks (Hewlett Packard Enterprise)
primary_use: Routing, branch networks and cloud management
since: 1996
base: Sunnyvale, California, US (pre-acquisition headquarters)
age_basis: Juniper incorporated in 1996. HPE completed the acquisition on 2 July 2025. The employee count
  covers Juniper before that transaction.
staff:
  size: 11,271
  basis: Juniper, 31 Dec 2024, pre-acquisition
  source: https://www.sec.gov/Archives/edgar/data/1043604/000104360425000025/jnpr-20241231.htm
checked: 2026-12-30
company_sources:
  - label: Juniper incorporation record
    url: https://www.sec.gov/Archives/edgar/data/1043604/000089161801000244/f70571ex13-1.txt
  - label: Juniper FY2024 filing
    url: https://www.sec.gov/Archives/edgar/data/1043604/000104360425000025/jnpr-20241231.htm
  - label: HPE completes the acquisition, 2 Jul 2025
    url: https://www.hpe.com/us/en/newsroom/press-release/2025/07/hewlett-packard-enterprise-closes-acquisition-of-juniper-networks-to-offer-industry-leading-comprehensive-cloud-native-ai-driven-portfolio.html
hosting_note: Session Smart routing software runs on branch or provider equipment. Juniper Mist provides cloud
  management. A customer can run Session Smart independently of Mist.
hosting_sources:
  - label: Software-defined routing
    url: https://www.juniper.net/us/en/products/routers/session-smart-router.html
  - label: Network control
    url: https://www.cyber.gc.ca/en/alerts-advisories/juniper-networks-security-advisory-av26-1101
  - label: Hosted operations
    url: https://www.juniper.net/documentation/us/en/software/mist/mist-management/topics/topic-map/mist-subscription-types.html
  - label: Legacy firewalls
    url: https://arstechnica.com/information-technology/2015/12/unauthorized-code-in-juniper-firewalls-decrypts-encrypted-vpn-traffic/
products:
  - area: Software-defined routing
    names:
      - Juniper Session Smart Router
    hosting: self-hosted
    source: https://www.juniper.net/us/en/products/routers/session-smart-router.html
  - area: Network control
    names:
      - Session Smart Conductor
    hosting: self-hosted
    source: https://www.cyber.gc.ca/en/alerts-advisories/juniper-networks-security-advisory-av26-1101
  - area: Hosted operations
    names:
      - Juniper Mist cloud
      - WAN Assurance
    hosting: cloud
    source: https://www.juniper.net/documentation/us/en/software/mist/mist-management/topics/topic-map/mist-subscription-types.html
  - area: Legacy firewalls
    names:
      - NetScreen appliances with ScreenOS
    hosting: self-hosted
    source: https://arstechnica.com/information-technology/2015/12/unauthorized-code-in-juniper-firewalls-decrypts-encrypted-vpn-traffic/
incident_review:
  checked: 2026-12-30
  note: The ScreenOS disclosure concerned unauthorised code in a legacy product. The later Session Smart records
    cover attacks involving unchanged credentials and exploitation of a different software issue.
  sources:
    - label: Canadian Centre for Cyber Security, AV26-1101
      url: https://www.cyber.gc.ca/en/alerts-advisories/juniper-networks-security-advisory-av26-1101
    - label: BleepingComputer on Juniper’s warning, Dec 2024
      url: https://www.bleepingcomputer.com/news/security/juniper-warns-of-mirai-botnet-scanning-for-session-smart-routers/
    - label: Juniper disclosure to the SEC, Dec 2015
      url: https://www.sec.gov/Archives/edgar/data/1043604/000119312515409739/d101404d8k.htm
---

Map each customer edge device to its management system. Ask who controls the appliance credentials and who can reimage a remote site when the normal management path is unavailable.
