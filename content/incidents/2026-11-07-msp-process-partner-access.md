---
date: 2026-11-07
date_basis: event
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: MSP Process operated the affected servers and stored data used by Microsoft Partner Center integrations.
severity_reason: The intruder reached application credentials and access tokens. Responders documented unauthorised changes in at least one downstream environment.
title: MSP Process intrusion puts delegated Microsoft access at risk
affects:
  msp-process: Authenticator, password reset and contact synchronisation infrastructure
  hudu: Hudu keys held by MSP Process, precautionary rotation guidance
  kaseya: IT Glue keys held by MSP Process, precautionary rotation guidance
integration_only:
  - hudu
  - kaseya
checked: 2026-12-29
sources:
  - label: MSP Process incident and recovery notice
    url: https://status.mspprocess.com/
  - label: Field Effect investigation
    url: https://fieldeffect.com/blog/msp-process-incident
  - label: Reporting by The Stack
    url: https://www.thestack.technology/msp-software-firm-hacked-with-customer-entra-environments-now-getting-pwned/
---

An intruder accessed MSP Process infrastructure containing credentials for partner administration. The company removed access, replaced credentials and contacted affected partners. Field Effect described changes to credentials and roles in a customer environment. MSP Process said it had re-enabled verification and identity management features by 30 November. Its separate precaution to rotate integration keys named Hudu and IT Glue. The notice did not establish compromise of those platforms.
