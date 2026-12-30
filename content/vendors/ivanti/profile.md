---
selection: incident
entity: Ivanti, Inc.
primary_use: Service management, device administration and remote access
since: 2017
base: South Jordan, Utah, US
age_basis: The Ivanti name dates to the 2017 combination of LANDESK and HEAT Software. Individual products
  have older histories.
staff:
  size: Nearly 3,000
  basis: Ivanti company estimate, checked Dec 2026
  source: https://www.ivanti.com/company/careers
checked: 2026-12-30
company_sources:
  - label: Ivanti merger announcement, 23 Jan 2017
    url: https://www.ivanti.com/en-au/company/press-releases/2017/landesk-and-heat-are-now-ivanti
  - label: Ivanti office locations
    url: https://www.ivanti.com/company/contacts
hosting_note: Ivanti Neurons for ITSM can be hosted by Ivanti or deployed by a customer. Connect Secure and
  Policy Secure gateways need local maintenance. A hosted ITSM instance can hold secrets for separate customer
  systems.
hosting_sources:
  - label: Service desk
    url: https://help.ivanti.com/ht/help/en_us/cloud/vnow/Connectors/connector-ISM.htm
  - label: Network access
    url: https://www.ivanti.com/blog/security-update-for-ivanti-connect-secure-and-ivanti-policy-secure-gateways
products:
  - area: Service desk
    names:
      - Ivanti Neurons for ITSM
    hosting: both
    source: https://help.ivanti.com/ht/help/en_us/cloud/vnow/Connectors/connector-ISM.htm
  - area: Network access
    names:
      - Ivanti Connect Secure
      - Ivanti Policy Secure
    hosting: self-hosted
    source: https://www.ivanti.com/blog/security-update-for-ivanti-connect-secure-and-ivanti-policy-secure-gateways
incident_review:
  checked: 2026-12-30
  note: The December 2026 event concerned hosted ITSM and customer-supplied secrets. The earlier attacks
    affected gateway software operated by customers. Their recovery steps are not interchangeable.
  sources:
    - label: Ivanti incident response and customer FAQ
      url: https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US
    - label: Ivanti update, 31 Jan 2024
      url: https://www.ivanti.com/blog/security-update-for-ivanti-connect-secure-and-ivanti-policy-secure-gateways
---

Inventory the service identities an MSP grants to ITSM connectors. An ITSM outage does not suspend the independent rights those identities hold in mail, directory and other cloud services.
