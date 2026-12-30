## How we assess severity

Each severity tag is our assessment of the **impact of one event** on the people and organisations involved. Read the vendor-specific scope alongside it. A critical incident at a service provider can involve a legitimate product without a breach of the software vendor.

- **Critical** applies when shared access has caused widespread destructive effects or disruption across multiple organisations, such as ransomware reaching several clients through an MSP.
- **High** covers successful exploitation of a management system, hostile remote control, serious disruption, data theft with substantial consequences or ransomware in a more limited setting.
- **Medium** covers a contained service interruption, disclosure of commercial or personal information, or possible exposure of sensitive credentials without evidence of their use.
- **Low** covers limited visibility of low-sensitivity records or a narrow supplier exposure. It also covers documented impersonation attempts with no identified account compromise, loss or operational harm.

We choose the highest impact supported by the cited evidence. The explanation under each event identifies the deciding facts. Ratings can change as investigations progress. Restoring a service does not erase earlier harm. No incident record means the severity is unknown.

The scale is editorial. [NIST incident response guidance](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf#page=35) describes factors such as service impact, data impact and recovery. [CVSS](https://www.first.org/cvss/specification-document) rates technical vulnerability severity. The tags here describe actual events and do not represent vendor ratings, CVSS scores or a prediction of risk for your organisation.

## How we label hosting

Ask who runs the application or management server. A local agent, a backup destination or the use of Azure alone cannot answer this.

- **Cloud** means the vendor or a supplier hosts the service for customers.
- **Self-hosted** means the MSP or customer runs the software on its own servers or in its own cloud subscription.
- **Cloud + self-hosted** means both models are documented. On a vendor profile, different products may supply each option. Check the individual product groups.
- **Unspecified** means the hosting model matters but the available evidence does not establish it.
- **Not applicable** covers cases such as a spreadsheet disclosure or misuse of an endpoint tool where no hosting environment is implicated.

The vendor filter shows available options across reviewed products. The incident filter describes the deployment involved in that event. A precautionary shutdown of another service or a patch for other editions does not extend the reported scope. Entries covering both models appear in both filters and count once in All.

## How we choose profiles

We screen the directory for evidence that a company serves MSPs directly. The shortlist covers tools for managing multiple clients, cloud marketplaces, and specialist services that MSPs deliver or use to run their business. These include managed security, wholesale communications, backup, documentation and billing. A general reseller programme alone is insufficient. We group related brands where one profile covers their products. Brand entries can still have their own notification channels.

We prioritise **MSP organisation counts**. A figure may come from a vendor, an attributed estimate or observed adoption of open-source software. It can refer to a particular region, a product, an earlier period or unpaid users. Check the scope and source before comparing two companies. Providers can use more than one platform.

Where a separate MSP figure is unavailable, we first consider vendors with a published partner count, then those with a customer count and finally those with a workforce estimate. For a staff range we use its lower bound. Within each group we sort from largest to smallest, breaking ties by vendor ID. We keep mixed audiences, staff, seats, devices and community members out of the MSP estimate.

Only an MSP figure produces a reach bar. The scale stays fixed across the directory and all profiles, including when you filter by hosting. **Unavailable** means we found no separate MSP figure. The company might still reach a large audience.

This is a research priority list drawn from the directory. Public figures vary in date and coverage, so the order cannot establish global market share or the security of any vendor.

## How we record incidents

The line graph groups records by the year of the event or, when only the notice date is available, the year of the notice. The index counts each event once across vendors and hosting models. The graph keeps the same scale as you change filters. A zero means this directory has no matching record for that year. Disclosure and review coverage vary over time, so changes in the line alone cannot establish a change in risk.

Each entry represents a publicly documented event or campaign. The date identifies either the event or the notice, with month precision where necessary. We distinguish incidents inside a vendor, unintended data exposure, attacks on availability, exploitation at installations, third-party incidents, misuse of legitimate software and impersonation of trusted brands. The **Hide tool misuse and brand impersonation** option removes that last category from the chart, counts and index. The remaining records can still involve third parties or customer deployments. One event can appear on several profiles. It counts once in the index and has one severity across all references. The **Integration only** label identifies a connection to another service. It can describe precautionary suspension or a warning about earlier access. Neither implies a separate breach of the linked vendor.

Some incidents involve both exploitation and misuse of another product. For example, attackers exploited PaperCut servers and ran legitimate remote tools on victim systems. The index counts the server attack once and keeps it visible when you hide misuse. The remote tool vendors’ profiles label their role as misuse. The hosting and severity tags describe the primary incident.

**Confirmed** means a provider or official source confirmed the stated event or observed exploitation. **Reported** means researchers or the press described it, a public reproduction of a notice is the available evidence, or the extent remains uncertain. **Under investigation** means material details are still being established. These labels describe the evidence. They do not indicate that every customer was affected.

We look for public accounts under vendor names, former brands and products. We check for earlier reports of the same campaign and link the relevant products to a single record. A follow-up notice can change the assessment. Routine outages, patch releases, uncorroborated allegations and proof-of-concept demonstrations alone do not qualify. We include public findings from vendor notices, regulators, investigators and attributable reporting. Private notices can be missing and sources may change. Each history review covers a particular date. New findings can appear later with their own check dates. An empty list cannot establish a clean history.

## Reading a company profile

The employee figure describes the business or group shown by its source. A linked label identifies an estimate, range or dated figure. Headcounts can change. They help prioritise research only when no audience figure is available. **Founded** uses the company's documented start year. Notes explain where the year refers to a predecessor, a project or a legal incorporation. Approximate age is the directory review year minus that start year. Product groups include published product names and relevant modules. Follow each catalogue link for current availability. Each notification link identifies its purpose. A status page can cover service health without carrying every security notice.
