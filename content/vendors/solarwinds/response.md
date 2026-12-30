---
checked: 2026-12-30
question: How will we know which customer systems need a trusted update and which alerts need a manual handoff?
request: A release verification record, a tenant-specific integration inventory and results of a test page
  with automation disabled.
cases:
  - event: 2026-12-13-solarwinds-incident-response
    title: Incident Response access
    scope: SolarWinds detected unauthorised access to the production environment of the former Squadcast service.
    disclosure: SolarWinds says it notified customers on 13 Dec 2026. Its public notice lists service functions
      individually.
    containment: It ended sessions, rotated credentials, invalidated API tokens and suspended webhooks and workflows.
    recovery: Paging and escalation continued. Users had to reconnect Slack, Teams and Jira. Saved workflows could
      still be inactive.
    follow_up: SolarWinds described its investigation as open. MSPs can test notification paths separately from
      automated actions.
    gap: What evidence will show each tenant that suspended actions resumed and any missed work was reconciled?
    sources:
      - label: SolarWinds incident notice and recovery actions
        url: https://www.solarwinds.com/trust-center/security-advisories/solarwinds-incident-response-december-2026-security-incident
  - event: 2020-12-solarwinds-msp-information
    title: Orion software updates
    scope: Compromised Orion builds reached customers through software updates. The former MSP business separately
      reported theft of employee and partner data.
    disclosure: FireEye alerted SolarWinds on 12 Dec 2020. Its 17 Dec update described affected releases
      distributed between March and June.
    containment: SolarWinds made fixes available even to customers outside active maintenance.
    recovery: It released a further Orion fix on 15 Dec. Installing a corrected build could not establish whether
      earlier access had occurred.
    follow_up: The 11 Jan 2021 investigation explained how the attacker inserted code during the build. N-able
      subsequently detailed its own scope.
    gap: How does a customer verify the origin of a replacement build and investigate exposure before the upgrade?
    sources:
      - label: SolarWinds Orion update, 17 Dec 2020
        url: https://www.solarwinds.com/blog/solarwinds-update-on-security-vulnerability
      - label: SolarWinds investigation, 11 Jan 2021
        url: https://www.solarwinds.com/blog/new-findings-from-our-investigation-of-sunburst
      - label: N-able annual filing, pages 35–36
        url: https://www.sec.gov/Archives/edgar/data/1834488/000183448822000040/nabl-20211231.htm
---

SolarWinds published findings on how its build process was compromised. Its later on-call notice identified which functions remained available while it restricted automation.
