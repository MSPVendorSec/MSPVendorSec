---
checked: 2026-12-30
question: Who inventories client pollers and validates that a patched monitoring host is clean?
request: An instance and poller inventory, update dates, a recovery test and evidence of credential review
  after suspected compromise.
cases:
  - event: 2026-11-29-cacti-monitoring
    title: Monitoring server
    scope: Researchers reported attacks against installations with guest access. The maintainers separately
      documented a deployment-specific issue in December.
    disclosure: watchTowr reported exploitation on 29 Nov 2026. The project published its November security
      advisory that day.
    containment: The project identified affected releases and listed a fixed version. Operators need to review
      guest access and restrict exposure.
    recovery: Verify that the installation runs a corrected release and review earlier activity before
      reconnecting managed networks.
    follow_up: The later advisory warrants a separate configuration check. It does not establish another observed
      attack.
    gap: The public reports cannot establish which client pollers or stored credentials an intruder reached.
    sources:
      - label: watchTowr update on observed exploitation
        url: https://watchtowr.com/intelligence/4http2root-cacti-zero-day-faq/
      - label: Cacti maintainers’ November advisory
        url: https://github.com/Cacti/cacti/security/advisories/GHSA-5x85-g4vc-gq53
      - label: Separate December advisory from Cacti
        url: https://github.com/Cacti/cacti/security/advisories/GHSA-qpc4-4j9q-wc9g
  - event: 2023-03-29-cacti-botnet-activity
    title: Botnet activity
    scope: FortiGuard Labs observed attackers targeting Cacti servers in campaigns that distributed botnet malware.
    disclosure: A project fix was available in December 2022. FortiGuard Labs reported activity seen in early 2023
      on 29 Mar.
    containment: The project released corrected code. Fortinet advised administrators to update vulnerable installations.
    recovery: An operator must also look for evidence of an earlier compromise and decide whether a rebuild is
      necessary.
    follow_up: Fortinet documented subsequent activity after the patch became available.
    gap: The reports give no reliable figure for recovered Cacti hosts or the number of MSPs affected.
    sources:
      - label: FortiGuard Labs campaign report, 29 Mar 2023
        url: https://www.fortinet.com/blog/threat-research/moobot-strikes-again-targeting-cacti-and-realtek-vulnerabilities
      - label: FortiGuard patch chronology
        url: https://filestore.fortinet.com/fortiguard/outbreak_alert/cacti_command_injection_vulnerability/report.pdf
      - label: Cacti project security advisory
        url: https://github.com/Cacti/cacti/security/advisories/GHSA-6p93-p743-35gf
---

Maintainers published version guidance. External researchers reported attacks. The team hosting a Cacti installation owns investigation, containment and recovery.
