---
selection: incident
entity: Mistral AI
primary_use: AI assistants and development workspaces
since: 2023
base: Paris, France (registered office)
age_basis: The company dates its start to April 2023. Vibe for work includes the assistant previously called Le Chat.
staff:
  size: 900+
  basis: Reported estimate, LinkedIn News, 2026
  source: https://www.linkedin.com/news/story/american-ai-giants-face-a-fresh-challenge-from-europe-7581932/
checked: 2026-12-30
company_sources:
  - label: Mistral AI history
    url: https://mistral.ai/about/
  - label: Registered entity and products, commercial terms
    url: https://legal.mistral.ai/documents/Commercial%20Terms%20of%20Service-1.pdf
hosting_note: Mistral supports hosted services and private deployments for enterprise customers. The reported
  incident concerned active hosted Vibe workspaces. An independently deployed model has a different operating
  boundary.
hosting_sources:
  - label: Assistant and coding
    url: https://mistral.ai/products/vibe/
  - label: Model development
    url: https://mistral.ai/products/studio/
products:
  - area: Assistant and coding
    names:
      - Vibe for work (Le Chat)
      - Vibe for code
    hosting: both
    source: https://mistral.ai/products/vibe/
  - area: Model development
    names:
      - Mistral Studio
    hosting: both
    source: https://mistral.ai/products/studio/
incident_review:
  checked: 2026-12-30
  note: The assessment relies on reporting about customer notifications. The cited material did not establish
    which files or secrets, if any, were copied from an individual sandbox.
  sources:
    - label: SecurityWeek reporting on the Vibe notice
      url: https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/
---

A coding assistant may handle a working copy of a client repository and short-lived credentials. Keep an inventory of the repositories, tools and accounts a hosted session is permitted to use.
