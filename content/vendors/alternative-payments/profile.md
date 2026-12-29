---
entity: Alternative Payments
primary_use: Payment processing and receivables
since: 2021
base: New York, New York, US
age_basis: The founding year refers to Alternative Payments.
checked: 2026-12-29
staff:
  size: "55"
  source: https://www.alternativepayments.io/resources/msp-success-alternative-payments-debuts-api-to-accelerate-msp-payment-workflows
  basis: MSP Success interview summary
company_sources:
  - url: https://www.alternativepayments.io/resources/msp-success-alternative-payments-debuts-api-to-accelerate-msp-payment-workflows
    label: Company background
  - url: https://www.alternativepayments.io/llm-info
    label: Company details
hosting_note: Alternative Payments hosts its services on Amazon Web Services. Clients use a payment portal connected to the MSP’s billing system.
hosting_sources:
  - url: https://www.alternativepayments.io/solutions/security
    label: Service architecture
  - url: https://www.alternativepayments.io/llm-info
    label: Deployment details
products:
  - area: Billing
    hosting: cloud
    names:
      - Invoice processing
      - Payment collection
      - Reconciliation
    source: https://www.alternativepayments.io/solutions/msps
  - area: Client payments
    hosting: cloud
    names:
      - Auto-Pay
      - Payment portal
    source: https://www.alternativepayments.io/llm-info
incident_review:
  checked: 2026-12-29
  note: The review focused on the MSP payments company at alternativepayments.io. Unrelated incidents concerning alternative payment methods or similarly named services were excluded.
  sources:
    - url: https://alternativepayments.statuspage.io/history
      label: Incident history
    - url: https://www.alternativepayments.io/solutions/security
      label: Payment security
---

MSPs can import invoices, collect payments and reconcile transactions with accounting records. The company also offers scheduled payments for recurring service agreements.
