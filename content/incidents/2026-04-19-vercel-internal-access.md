---
date: 2026-04-19
date_basis: notice
kind: vendor
status: confirmed
severity: high
hosting: cloud
hosting_note: Vercel’s hosted project environment was affected. Self-hosting Next.js alone does not imply exposure.
severity_reason: An intruder accessed internal systems and customer configuration values that could include
  production credentials.
title: Vercel reports unauthorised access and exposure of project variables
affects:
  vercel: Vercel internal systems and a subset of hosted customer projects
checked: 2026-12-30
sources:
  - label: Vercel security bulletin, 19 Apr to 16 Oct 2026
    url: https://vercel.com/kb/bulletin/vercel-april-2026-security-incident
  - label: Vercel guidance on rotating secrets
    url: https://vercel.com/docs/environment-variables/rotating-secrets
---

Vercel traced the intrusion to an employee account connected to a compromised third-party application. It notified customers whose project variables were implicated and recommended replacing potentially exposed secrets. The vendor marked remediation complete on 16 October.
