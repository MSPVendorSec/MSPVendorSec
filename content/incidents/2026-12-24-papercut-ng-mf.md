---
date: 2026-12-24
date_basis: notice
kind: exploitation
status: confirmed
severity: high
severity_reason: PaperCut confirmed that attackers ran code remotely on exposed print management
  servers. The vendor described a limited number of reports and did not establish the full impact.
hosting: self-hosted
hosting_note: The attacks targeted internet-facing NG and MF application servers. PaperCut excludes
  Hive, Pocket, Mobility Print and Print Deploy from the 29 December bulletin.
title: PaperCut confirms attacks on internet-facing NG and MF servers
affects:
  papercut: PaperCut NG and MF · application servers run by customers or providers
checked: 2026-12-29
sources:
  - label: PaperCut fixes, upgrade checklist and signs of compromise, 29 December
    url: https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/
  - label: PaperCut advance warning, 24 December
    url: https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/
  - label: Center for Internet Security advisory 2026-166
    url: https://www.cisecurity.org/advisory/multiple-vulnerabilities-in-papercut-ngmf-could-allow-for-remote-code-execution_2026-166
---

PaperCut warned of targeted exploitation on 24 December 2026 and released fixes on 29 December. It found that attackers combined several flaws to run code on the application server. The bulletin also covers issues found during testing and does not specify which individual flaws the attackers used.

**Check every NG and MF installation**, including internal and already upgraded servers. Start with systems that are or were public. Keep public access blocked while checking and upgrading. If compromise is suspected, preserve evidence and start incident response before changing the server.

PaperCut's 29 December guidance directs administrators to **26.0.8** or **25.0.15** for sites staying on 25.x. Sites on 24.x or earlier need to move to 26.0.8. The 10 December update alone is insufficient. Review the Release Station checklist, update the application and site servers together, update secondary print servers and verify the installed versions.
