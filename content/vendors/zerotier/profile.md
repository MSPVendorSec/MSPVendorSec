---
selection: incident
entity: ZeroTier, Inc.
primary_use: Virtual networks and remote connectivity
since: 2015
base: San Francisco, California, US
age_basis: The project began in 2011 and released open-source software in 2013, the year shown on the company
  profile. The company’s US securities filing gives 2015 as the year of incorporation.
staff:
  size: 11–50
  basis: Public company profile, checked 30 Dec 2026
  source: https://www.linkedin.com/company/zerotier
checked: 2026-12-30
company_sources:
  - label: ZeroTier project and company timeline
    url: https://www.zerotier.com/about/
  - label: ZeroTier Form D, 2015
    url: https://www.sec.gov/Archives/edgar/data/1636378/000163637815000002/primary_doc.xml
  - label: ZeroTier public company profile
    url: https://www.linkedin.com/company/zerotier
  - label: ZeroTier corporate contact in privacy policy
    url: https://www.zerotier.com/privacy-policy/
hosting_note: Central is a managed network controller. Operators can instead run their own controller and hold
  the keys themselves. The location of endpoint software alone cannot identify who controls network
  membership.
hosting_sources:
  - label: Hosted network management
    url: https://docs.zerotier.com/new-central/
  - label: Local network control
    url: https://docs.zerotier.com/what-is-a-controller/
products:
  - area: Hosted network management
    names:
      - ZeroTier Central
    hosting: cloud
    source: https://docs.zerotier.com/new-central/
  - area: Local network control
    names:
      - ZeroTier One
      - Self-hosted network controller
    hosting: self-hosted
    source: https://docs.zerotier.com/what-is-a-controller/
incident_review:
  checked: 2026-12-30
  note: ZeroTier confirmed access to its systems. The public evidence leaves access to controller keys
    unresolved. Its guidance differentiates hosted controllers from customer-held keys.
  sources:
    - label: ZeroTier incident update and controller FAQ
      url: https://status.zerotier.com/posts/details/PEAUZTB
---

For each client network, document who controls membership and who holds the controller keys. A change to that trust relationship can require moving approved devices even when their software has stayed the same.
