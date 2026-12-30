---
date: 2026-12-26
date_basis: notice
kind: vendor
status: investigating
severity: high
hosting: cloud
hosting_note: The incident concerns the public registry operated for the Ansible community. Privately hosted repositories are outside the stated scope.
severity_reason: A distribution service was suspended and researchers reported access to production systems. The evidence does not establish compromise of every downloaded collection.
title: Ansible takes its community Galaxy registry offline
affects:
  ansible: Ansible Community Galaxy public automation registry
checked: 2026-12-30
sources:
  - label: Ansible community announcement
    url: https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041
  - label: Lava findings on the registry
    url: https://lava.security/blog/ansible-galaxy-compromise
---

Ansible community leaders reported a security incident and suspended access to Galaxy during the investigation. Lava described unauthorised changes in the production service. These reports support reviewing dependency integrity. They do not show that all users of Ansible or Red Hat products were affected.
