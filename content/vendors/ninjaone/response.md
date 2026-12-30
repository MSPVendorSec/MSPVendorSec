---
checked: 2026-12-30
question: Can you stop an attacker who is already signed in to a technician account?
request: A demonstration of session revocation, a fresh authentication challenge for high-impact actions and the audit trail an MSP can export.
cases:
  - event: 2019-07-24-ninjarmm-partner-ransomware
    title: NinjaRMM account
    scope: Attackers used one MSP’s account to spread ransomware. NinjaRMM, now NinjaOne, said its own platform was intact.
    disclosure: On 24 Jul 2019 NinjaRMM warned partners by email after a customer reported the attack. CRN published the vendor’s explanation.
    containment: The warning urged two-factor authentication. The public account leaves the timing of session revocation unclear.
    recovery: The reports give no endpoint recovery date for the affected MSP. The vendor focused its public guidance on preventing repeat attacks.
    follow_up: NinjaOne announced fresh sign-in checks for sensitive actions. Its December 2019 review confirmed mandatory multifactor authentication for all users.
    gap: The vendor suspected reuse of a browser session. The reviewed sources do not confirm the initial access method.
    sources:
      - label: CRN on the partner warning
        url: https://www.crn.com/news/channel-programs/ninjarmm-partner-used-to-seed-ransomware
      - label: NinjaOne enforcement plan
        url: https://www.ninjaone.com/blog/ransomware-attacks/
      - label: NinjaOne 2019 review
        url: https://www.ninjaone.com/blog/ninjarmm-2019-2020-new-features/
  - event: 2026-06-ninjaone-agent-impersonation
    title: Agent misuse
    scope: A phishing campaign tricked users into installing an attacker-controlled NinjaOne agent. Cato found no evidence of a platform compromise.
    disclosure: Cato published its research on 10 Jun 2026. The disclosure timeline describes contact with a hosting provider.
    containment: On 19 Jun Cato reported that the download it had identified was no longer available. It did not identify who removed it.
    recovery: The report does not establish when affected organisations removed the agents or recovered their systems.
    follow_up: Cato clarified the distinction between misuse of legitimate software and a product flaw in its June update.
    gap: This account cannot tell a buyer when NinjaOne was notified, whether it suspended a tenant, or how quickly it responded.
    sources:
      - label: Cato investigation and 19 Jun update
        url: https://www.catonetworks.com/blog/cato-ctrl-previously-undocumented-ninjaone-rmm-abuse-chain/
  - precaution_date: 2026-10-21
    title: Certificate trust
    scope: NinjaOne responded to a reported incident at certificate authority eMudhra. It reported no evidence of exploitation against NinjaOne.
    disclosure: On 21 Oct 2026 NinjaOne announced precautionary changes to the certificates its agents would trust.
    containment: It distributed updated agents that removed trust in the affected certificate roots.
    recovery: NinjaOne asked customers using affected certificates to replace them and explained how validation failures could interrupt downloads or automation.
    follow_up: On 29 Oct the vendor confirmed deployment across its customer environments, including commercial and FedRAMP Moderate services.
    gap: This is evidence of a supplier precaution. It cannot establish how NinjaOne would recover from a compromise of its own service.
    sources:
      - label: NinjaOne eMudhra notices, 21 and 29 Oct
        url: https://trust.ninjaone.com/security-updates/
---

NinjaOne documented a move from recommending multifactor authentication to requiring it. The public record says much less about restoring the affected partner’s endpoints.
