---
checked: 2026-12-30
question: When a service is suspended, which connected accounts must we disable or rotate immediately, and how
  do we prove they are safe to reconnect?
request: A dependency list, dated restoration criteria, third-party validation results and a post-reconnection
  sign-in report.
cases:
  - event: 2026-12-21-ivanti-itsm-integrations
    title: ITSM integrations
    scope: Ivanti reported access to stored customer credentials. Microsoft observed misuse of integration
      identities to access mail in some tenants.
    disclosure: Ivanti described activity from 17 Dec 2026. Microsoft began investigating on 18 Dec and published
      its findings on 22 Dec.
    containment: Ivanti suspended services and urged customers to rotate secrets at connected providers without
      waiting for its service to return.
    recovery: Ivanti said it would validate hardening before bringing environments back. The reviewed FAQ gave no
      confirmed time for full recovery.
    follow_up: Microsoft described changes to additional identities. Review newly registered credentials and
      permissions beyond the original connector.
    gap: Which tenants had specific credentials used, and did the proposed independent verification cover each
      restored environment?
    sources:
      - label: Ivanti incident response and customer FAQ
        url: https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident?language=en_US
      - label: Microsoft findings on affected application identities
        url: https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/
  - event: 2024-01-31-ivanti-gateway-intrusions
    title: Remote gateways
    scope: Authorities documented exploitation of Ivanti Connect Secure and Policy Secure gateways at multiple
      organisations.
    disclosure: Ivanti issued mitigation advice and announced patches for specified releases on 31 Jan 2024.
      Agencies later detailed additional findings.
    containment: Ivanti supplied software updates and reset guidance. Operators needed to treat potentially
      compromised gateways as an incident.
    recovery: The vendor explained when an earlier reset and patch sequence was sufficient. Authorities warned
      that some evidence could survive a reset.
    follow_up: Review credentials and connected services as well as appliance integrity. Verify the response
      against the installed version.
    gap: A passing integrity check cannot by itself rule out earlier access to other systems.
    sources:
      - label: Ivanti update, 31 Jan 2024
        url: https://www.ivanti.com/blog/security-update-for-ivanti-connect-secure-and-ivanti-policy-secure-gateways
      - label: Ivanti reset guidance, Feb 2024
        url: https://www.ivanti.com/blog/security-update-for-ivanti-connect-secure-and-ivanti-policy-secure-gateways-282024
      - label: Joint agency advisory AA24-060B, Feb 2024
        url: https://www.cisa.gov/sites/default/files/2024-02/AA24-060B-Threat-Actors-Exploit-Multiple-Vulnerabilities-in-Ivanti-Connect-Secure-and-Policy-Secure-Gateways_0.pdf#page=2
---

Ivanti advised customers to change external credentials while its hosted environment was still offline. The earlier gateway response required operators to coordinate resets and software updates.
