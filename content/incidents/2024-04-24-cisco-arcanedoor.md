---
date: 2024-04-24
date_basis: notice
kind: exploitation
status: confirmed
severity: high
hosting: self-hosted
hosting_note: The investigation concerned Cisco software running on customer firewalls.
severity_reason: Attackers compromised perimeter equipment and established persistent access on affected devices.
title: Cisco discloses ArcaneDoor attacks on firewall appliances
affects:
  cisco: Cisco ASA and Firepower Threat Defense software · CVE-2024-20353 and CVE-2024-20359
checked: 2026-12-30
sources:
  - label: Cisco event response, 24 Apr 2024
    url: https://sec.cloudapps.cisco.com/security/center/resources/asa_ftd_attacks_event_response
  - label: Cisco Talos campaign review, 24 Apr 2024
    url: https://blog.talosintelligence.com/arcanedoor-new-espionage-focused-campaign-found-targeting-perimeter-network-devices/
---

A customer report prompted a Cisco investigation of attacks on perimeter devices. Cisco issued software updates and shared findings from its response. The company urged an upgrade even where owners had seen no signs of compromise.
