---
checked: 2026-12-30
question: Who assesses a firewall for past compromise and authorises a rebuild or credential replacement?
request: A device-level triage example, a recovery decision tree and the procedure for preserving evidence
  before resets.
cases:
  - event: 2024-04-12-pan-os-globalprotect
    title: GlobalProtect
    scope: Attackers compromised some PAN-OS firewalls running affected GlobalProtect features. The vendor
      excluded several other product families from this issue.
    disclosure: Palo Alto Networks published its advisory on 12 Apr 2024. Unit 42 issued a separate incident analysis.
    containment: The vendor released mitigations and hotfixes and updated its scope as the investigation developed.
    recovery: Its guidance distinguished patching from recovery steps for a device with evidence of compromise,
      including stronger reset options through support.
    follow_up: Unit 42 revised investigation and recovery recommendations throughout April.
    gap: Can the operator demonstrate how it classified each device before selecting the recovery procedure?
    sources:
      - label: Palo Alto Networks advisory, 12 Apr 2024
        url: https://security.paloaltonetworks.com/CVE-2024-3400
      - label: Unit 42 incident analysis and updates, Apr 2024
        url: https://unit42.paloaltonetworks.com/cve-2024-3400/
  - event: 2026-12-10-pan-os-sign-in
    title: SAML sign-in
    scope: The company observed attempts against unmitigated PAN-OS devices. An active SAML profile was a key
      condition.
    disclosure: Palo Alto Networks published on 9 Dec 2026. CISA listed the issue on 10 Dec and the vendor updated
      its notice on 14 Dec.
    containment: The advisory identifies corrected builds and interim protections, with separate instructions for
      Prisma Access.
    recovery: Verify the authentication configuration, software version and sign-in availability on each affected
      deployment.
    follow_up: Reassess exposure against the updated conditions rather than assuming that all firewall
      installations had equal exposure.
    gap: The listing does not quantify disruption, identify customers or establish account takeover.
    sources:
      - label: CISA exploitation record for CVE-2026-0342
        url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-0342
      - label: PAN-OS sign-in advisory for CVE-2026-0342
        url: https://security.paloaltonetworks.com/CVE-2026-0342
---

The GlobalProtect response matched recovery actions to evidence of compromise. The later advisory required administrators to check the identity configuration as well as the release number.
