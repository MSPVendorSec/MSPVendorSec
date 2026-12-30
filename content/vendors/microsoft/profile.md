---
selection: incident
entity: Microsoft Corporation
primary_use: Identity, productivity, infrastructure and endpoint services
since: 1975
base: Redmond, Washington, US
age_basis: The company dates its founding to 1975. It moved to the Redmond campus in 1986.
staff:
  size: ≈223,000
  basis: Full time worldwide, 30 Jun 2026
  source: https://www.microsoft.com/investor/reports/ar26/
checked: 2026-12-30
company_sources:
  - label: Microsoft history and location
    url: https://news.microsoft.com/facts-about-microsoft/
  - label: Microsoft annual report, FY2026
    url: https://www.microsoft.com/investor/reports/ar26/
hosting_note: Microsoft operates its online services. An MSP controls tenant identities, permissions, devices
  and locally installed server software. A Microsoft platform fix may still require customer credential
  rotation or verification.
hosting_sources:
  - label: Productivity clients
    url: https://learn.microsoft.com/en-us/microsoft-365/commerce/plan-subscription-model-reference
  - label: Endpoint administration
    url: https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365bp-security-faq?view=o365-worldwide
  - label: Browser credentials
    url: https://explore.microsoft.com/en-us/edge/features/microsoft-password-manager
  - label: Cloud APIs
    url: https://azure.microsoft.com/en-us/products/api-management
  - label: Local email
    url: https://www.microsoft.com/licensing/faqs/9
  - label: Web servers
    url: https://learn.microsoft.com/en-us/aspnet/core/tutorials/publish-to-iis?tabs=net-cli&view=aspnetcore-9.0
products:
  - area: Business services
    names:
      - Microsoft 365
      - Exchange Online
      - Microsoft Entra ID
    hosting: cloud
    source: https://learn.microsoft.com/en-us/microsoft-365/commerce/plan-subscription-model-reference
  - area: Endpoint administration
    names:
      - Microsoft Intune
      - Microsoft Defender for Business
    hosting: cloud
    source: https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365bp-security-faq?view=o365-worldwide
  - area: Productivity clients
    names:
      - Microsoft Outlook
      - Microsoft 365 Apps
    hosting: not-applicable
    source: https://learn.microsoft.com/en-us/microsoft-365/commerce/plan-subscription-model-reference
  - area: Browser credentials
    names:
      - Microsoft Password Manager in Edge
    hosting: not-applicable
    source: https://explore.microsoft.com/en-us/edge/features/microsoft-password-manager
  - area: Cloud APIs
    names:
      - Azure API Management
    hosting: cloud
    source: https://azure.microsoft.com/en-us/products/api-management
  - area: Local email
    names:
      - Exchange Server Subscription Edition
    hosting: self-hosted
    source: https://www.microsoft.com/licensing/faqs/9
  - area: Web servers
    names:
      - Windows Server
      - Internet Information Services (IIS)
      - ASP.NET
    hosting: self-hosted
    source: https://learn.microsoft.com/en-us/aspnet/core/tutorials/publish-to-iis?tabs=net-cli&view=aspnetcore-9.0
incident_review:
  checked: 2026-12-30
  note: The Exchange Online intrusion involved customer mailboxes. The Midnight Blizzard response concerned
    Microsoft corporate mail. The 2026 campaigns and product disclosures require separate checks for device,
    server and tenant activity.
  sources:
    - label: Microsoft Security Response Center, 11 Jul 2023
      url: https://www.microsoft.com/en-us/msrc/blog/2023/07/microsoft-mitigates-china-based-threat-actor-storm-0558-targeting-of-customer-email/
    - label: Microsoft initial response, 19 Jan 2024
      url: https://www.microsoft.com/en-us/msrc/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard
    - label: Microsoft API Management update, CVE-2026-139934
      url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934
    - label: Microsoft Exchange on the web update, CVE-2026-145693
      url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
    - label: Microsoft ASP.NET runtime update, CVE-2026-142748
      url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
    - label: Microsoft IIS access controls update, CVE-2026-105519
      url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
    - label: Microsoft Windows HTTP stack update, CVE-2026-145705
      url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145705
    - label: Microsoft Outlook client update, CVE-2026-124194
      url: https://msrc.microsoft.com/update-guide/en-US/vulnerability/CVE-2026-124194
    - label: Huntress findings on the device registration campaign
      url: https://www.huntress.com/blog/device-code-phishing-m365-registrations
---

An MSP may manage the same customer through a partner relationship, tenant accounts, cloud service identities and Windows servers. Name the affected boundary first. A cloud mitigation cannot update an on-premises server or replace a client’s secrets.
