---
date: 2022-10
date_basis: event
kind: misuse
status: confirmed
severity: high
hosting: not-applicable
hosting_note: Investigators traced the activity to remote tools on computers in the affected organisation.
severity_reason: Attackers gained remote control and deployed ransomware in a victim network.
title: Several remote support tools appear in a Hive ransomware intrusion
affects:
  atera: Atera remote management agent
  connectwise: ScreenConnect remote access software
checked: 2026-12-29
sources:
  - label: The DFIR Report, September 2023
    url: https://thedfirreport.com/2023/09/25/from-screenconnect-to-hive-ransomware-in-61-hours/
---

The DFIR Report documented an October intrusion that began with ScreenConnect access. The intruders installed other remote tools, including Atera, as they moved across the network and later deployed Hive ransomware.
