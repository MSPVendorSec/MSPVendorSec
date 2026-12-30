---
selection: incident
entity: Ansible project and Red Hat, Inc.
primary_use: Infrastructure and configuration automation
since: 2012
base: Distributed project. Red Hat is based in Raleigh, North Carolina, US.
age_basis: The year refers to the open-source project. The company announced AnsibleWorks in 2013. Red Hat
  acquired Ansible in 2015.
checked: 2026-12-30
company_sources:
  - label: Red Hat technical presentation on the 2012 project origins
    url: https://people.redhat.com/tcameron/TXLF-2025/TXLF-2025_Ansible.pdf#page=15
  - label: AnsibleWorks launch, 5 Mar 2013
    url: https://forum.ansible.com/t/introducing-ansibleworks/12455
  - label: Red Hat acquisition and operating location, 2015
    url: https://www.redhat.com/en/blog/faq-red-hat-acquires-ansible
hosting_note: Community Galaxy distributes automation content. Organisations can instead curate content in
  their own hub. Red Hat offers hosted and self-managed platform deployments.
hosting_sources:
  - label: Community registry
    url: https://docs.ansible.com/projects/ansible/latest/galaxy/dev_guide.html
  - label: Automation platform
    url: https://www.redhat.com/en/technologies/management/ansible/ansible-deployment-options
  - label: Local execution
    url: https://docs.ansible.com/projects/ansible/latest/collections_guide/collections_installing.html
products:
  - area: Community registry
    names:
      - Ansible Galaxy
    hosting: cloud
    source: https://docs.ansible.com/projects/ansible/latest/galaxy/dev_guide.html
  - area: Automation platform
    names:
      - Red Hat Ansible Automation Platform
    hosting: both
    source: https://www.redhat.com/en/technologies/management/ansible/ansible-deployment-options
  - area: Local execution
    names:
      - Ansible command-line tools
      - ansible-galaxy
    hosting: self-hosted
    source: https://docs.ansible.com/projects/ansible/latest/collections_guide/collections_installing.html
incident_review:
  checked: 2026-12-30
  note: The public investigation concerned the community distribution service. The scope of altered content and
    the status of particular downloads require independent verification.
  sources:
    - label: Ansible community announcement
      url: https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041
---

Automation jobs can apply one set of changes to several clients. Record the collection source, version and integrity evidence for each run, including content copied to private mirrors.
