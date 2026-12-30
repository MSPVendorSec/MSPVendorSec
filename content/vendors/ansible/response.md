---
checked: 2026-12-30
question: How will you identify collections that need revalidation, including copies retrieved from a mirror?
request: A dated integrity statement, independently verified release digests and a procedure for re-enabling
  automated imports.
cases:
  - event: 2026-12-26-ansible-galaxy
    title: Galaxy registry
    scope: Ansible community leadership confirmed an incident at Galaxy. Lava reported unauthorised changes to the
      registry service.
    disclosure: The community forum announced downtime on 26 Dec 2026. Its 28 Dec update described the security response.
    containment: Responders took Galaxy offline, rotated credentials and invalidated sessions.
    recovery: The cited announcement kept the service offline for investigation. It gave no verified completion
      time for the integrity review.
    follow_up: The community designated the forum for updates. Lava published further findings on 29 Dec.
    gap: The notices do not establish that every collection was altered. Which versions and cached copies can be
      independently verified?
    sources:
      - label: Ansible community announcement
        url: https://forum.ansible.com/t/galaxy-ansible-com-currently-down/47041
      - label: Lava findings on the registry
        url: https://lava.security/blog/ansible-galaxy-compromise
---

The community described containment while forensic work continued. An MSP still needs evidence about the specific collections used in its jobs.
