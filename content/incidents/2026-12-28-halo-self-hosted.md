---
date: 2026-12-28
date_basis: notice
kind: exploitation
status: confirmed
severity: high
severity_reason: Halo found successful exploitation on some self-hosted servers. The scope of access
  is still under review.
hosting: self-hosted
hosting_note: Halo identified exploitation on self-hosted installations. It reported no evidence of
  compromise in its hosted service.
title: Halo confirms exploitation on unpatched self-hosted servers
affects:
  halopsa: HaloPSA · self-hosted instances
  cloudradial: Halo ticket synchronisation disrupted during the precautionary hosted shutdown
integration_only: [cloudradial]
checked: 2026-12-30
sources:
  - label: CloudRadial on affected ticket synchronisation
    url: https://status.cloudradial.com/incident/1167918
  - label: Huntress observations, 28 December 2026
    url: https://www.huntress.com/blog/halo2shell-halopsa
  - label: Halo status updates, 27–28 December 2026
    url: https://status.haloservicesolutions.com/pages/incident/63ef45da7ee94905308a1a4a/6b318584f2a4d403d2308306
  - label: BleepingComputer follow-up
    url: https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/
---

Halo reported evidence of exploitation on some unpatched self-hosted installations. At the time of its 28 December update, Halo said its hosted instances had been patched and showed no evidence of compromise. Huntress separately observed exploitation targeting one organisation on 28 December.
