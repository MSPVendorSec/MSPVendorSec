---
date: 2026-12-24
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Citrix expressly excluded customer-operated XenMobile Server installations from this data incident.
severity_reason: The attacker copied customer information. Depending on what an organisation stored, that data could include credentials used to manage devices.
title: Citrix rebuilds Endpoint Management after customer data theft
affects:
  citrix: Citrix Endpoint Management cloud service
checked: 2026-12-30
sources:
  - label: Citrix incident notice and action list
    url: https://community.citrix.com/techzone-blogs/110_security-updates/notice-of-security-incident-citrix-endpoint-management-cloud-service-r1675/
  - label: The Record on the extent of disclosure
    url: https://therecord.media/citrix-cyberattack-breach-cloud
---

Citrix says an intruder copied data from its production service on 24 December. The company removed the access, rebuilt the environment and rotated its own credentials. It asked customers to replace potentially exposed secrets and review enrolled devices. The data involved varied by customer.
