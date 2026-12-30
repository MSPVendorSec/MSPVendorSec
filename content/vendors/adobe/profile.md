---
selection: incident
entity: Adobe Inc.
primary_use: Document services and digital experience management
since: 1982
base: San Jose, California, US
age_basis: Adobe dates its founding to December 1982. California incorporation followed in 1983.
staff:
  size: 30,000+
  basis: Adobe fast facts, checked Dec 2026
  source: https://www.adobe.com/content/dam/cc/en/fast-facts/pdfs/fast-facts.pdf
checked: 2026-12-30
company_sources:
  - label: Adobe fast facts, founding and headquarters
    url: https://www.adobe.com/content/dam/cc/en/fast-facts/pdfs/fast-facts.pdf
  - label: Adobe FY2025 annual filing
    url: https://www.sec.gov/Archives/edgar/data/796343/000079634326000003/adbe-20251128.htm
hosting_note: Adobe updates Experience Manager as a Cloud Service. An MSP operating Experience Manager on a
  client server must track that installation separately. The document services below use Adobe’s cloud.
hosting_sources:
  - label: Web content
    url: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/deploy
  - label: Hosted content
    url: https://business.adobe.com/products/experience-manager/cloud-service
  - label: Documents and signing
    url: https://helpx.adobe.com/document-cloud/faq.html
  - label: Application server
    url: https://helpx.adobe.com/security/products/coldfusion/apsb23-47.html
products:
  - area: Web content
    names:
      - Adobe Experience Manager 6.5
    hosting: self-hosted
    source: https://experienceleague.adobe.com/en/docs/experience-manager-65/content/implementing/deploying/deploying/deploy
  - area: Hosted content
    names:
      - Experience Manager as a Cloud Service
    hosting: cloud
    source: https://business.adobe.com/products/experience-manager/cloud-service
  - area: Documents and signing
    names:
      - Acrobat Sign
      - Document Cloud services
    hosting: cloud
    source: https://helpx.adobe.com/document-cloud/faq.html
  - area: Application server
    names:
      - Adobe ColdFusion
    hosting: self-hosted
    source: https://helpx.adobe.com/security/products/coldfusion/apsb23-47.html
incident_review:
  checked: 2026-12-30
  note: The account disclosure, the ColdFusion attacks and the later Experience Manager exploitation record
    involve different products and recovery actions. An installed update can be superseded by another security
    fix.
  sources:
    - label: Adobe Experience Manager bulletin APSB25-90
      url: https://helpx.adobe.com/security/products/experience-manager/apsb25-90.html
    - label: Adobe customer security announcement, 3 Oct 2013
      url: https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement
    - label: Adobe bulletin APSB23-47, 19 Jul 2023
      url: https://helpx.adobe.com/security/products/coldfusion/apsb23-47.html
---

Identify which client sites use a locally maintained Experience Manager instance and which use the hosted service. Document signing and Adobe account administration introduce separate identity and customer-data risks.
