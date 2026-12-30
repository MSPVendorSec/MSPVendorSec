---
date: 2026-12-19
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Dicker Data identified the cloud environments used to administer partner Microsoft services.
severity_reason: An intruder used delegated administration to create accounts, grant privileges and reset passwords in customer environments.
title: Intruder uses Dicker Data’s CSP access to change Microsoft tenants
affects:
  dicker-data: Microsoft Cloud Solution Provider administration environments
checked: 2026-12-30
sources:
  - label: Dicker Data incident update and partner instructions
    url: https://www.dickerdata.com.au/blog/cyber-security-incident-update
  - label: Dicker Data ASX announcement, 22 Dec 2026
    url: https://announcements.asx.com.au/asxpdf/20261222/pdf/0784ynx0g318wc.pdf
  - label: Dicker Data permission changes, 24 Dec 2026
    url: https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions
---

Dicker Data says stolen credentials provided access on 19 and 20 December. Its initial notice counted 62 targeted tenants across 53 partners. Its 22 December ASX statement confirmed access to 57 tenants belonging to 48 partners and their customers. It terminated sessions, removed unauthorised access and contacted affected partners. It reported no evidence of data theft and excluded its internal systems, billing service and website. On 24 December it described terminating unnecessary delegated relationships and reducing Azure permissions.
