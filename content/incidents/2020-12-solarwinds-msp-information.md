---
date: 2020-12
date_basis: notice
kind: vendor
status: confirmed
severity: high
severity_reason: The compromise of the Orion build process put malicious code into customer updates.
hosting: self-hosted
hosting_note: Customers installed the affected Orion updates. The separate impact on the former MSP
  business concerned information held by its parent.
title: SolarWinds discloses compromised Orion builds and subsequent investigation identifies data theft
affects:
  solarwinds: Orion Platform software builds and updates
  n-able: Employee and MSP partner information at the former parent
third_party_only:
  - n-able
checked: 2026-12-30
sources:
  - label: SolarWinds Orion update, 17 Dec 2020
    url: https://www.solarwinds.com/blog/solarwinds-update-on-security-vulnerability
  - label: SolarWinds investigation, 11 Jan 2021
    url: https://www.solarwinds.com/blog/new-findings-from-our-investigation-of-sunburst
  - label: N-able annual filing, pages 35–36
    url: https://www.sec.gov/Archives/edgar/data/1834488/000183448822000040/nabl-20211231.htm
---

SolarWinds traced SUNBURST to the Orion build process and issued replacement software in December 2020. N-able’s filing also describes theft of employee and MSP partner information before the spin-off. SolarWinds **did not identify SUNBURST in N-able products**. The severity reflects the Orion supply-chain compromise.
