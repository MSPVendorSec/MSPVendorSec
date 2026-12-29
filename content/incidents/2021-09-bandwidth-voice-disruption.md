---
date: 2021-09
date_basis: event
kind: availability
status: confirmed
severity: medium
hosting: not-applicable
hosting_note: The disruption affected a telecommunications carrier that handled calls for multiple providers. It did not depend on a customer’s software deployment.
severity_reason: Partners reported intermittent failed calls and audio problems. The reports do not establish a sustained total outage for either provider.
title: Carrier attack disrupts calls for downstream providers
affects:
  1stream: bvoip (now 1Stream) · US and Canadian voice traffic
  cytracom: Voice calls routed through Bandwidth
checked: 2026-12-29
sources:
  - label: bvoip network notice preserved by 1Stream
    url: https://www.1stream.com/blog/us-canadian-national-network-outage-in-progress
  - label: ChannelPro interviews with both providers
    url: https://www.channelpronetwork.com/2021/09/30/what-channel-pros-need-to-know-about-the-bandwidth-com-ddos-attack/
  - label: Barracuda MSP advisory
    url: https://smartermsp.com/cybersecurity-threat-advisory-0066-21-threat-actors-targeting-voip-providers-with-ddos-attacks/
---

Bandwidth suffered a denial-of-service attack in late September. The heads of bvoip and Cytracom described intermittent call failures and quality problems to ChannelPro. The providers depended on the same upstream network. The reports did not identify a breach of either phone platform.
