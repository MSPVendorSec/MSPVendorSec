---
date: 2026-12-10
date_basis: notice
kind: exploitation
status: confirmed
severity: medium
hosting: self-hosted
hosting_note: The finding concerns an affected firewall running PAN-OS with the relevant sign-in configuration.
severity_reason: CISA describes disruption and unwanted requests from the firewall. The citation supplies no evidence of tenant takeover.
title: CISA records exploitation in PAN-OS single sign-on
affects:
  palo-alto-networks: PAN-OS SAML authentication · CVE-2026-0342
checked: 2026-12-30
sources:
  - label: CISA exploitation record for CVE-2026-0342
    url: https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=CVE-2026-0342
  - label: Product security advisory
    url: https://security.paloaltonetworks.com/CVE-2026-0342
---

The US catalog added this PAN-OS issue in December. The advisory distinguishes the affected firewall configurations from the wider range of Palo Alto Networks services. No customer count or loss estimate accompanies the listing.
