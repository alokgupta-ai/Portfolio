# Deliverable 05 — AI Lifecycle Governance & Approval Framework

**Organisation:** Northstar Global Bank (fictional)  
**Classification:** Illustrative enterprise AI governance framework

## 1. Purpose

This framework establishes mandatory governance checkpoints throughout the lifecycle of an AI system. It ensures that AI solutions are assessed, approved, developed, validated, deployed, monitored and retired under defined accountability and control arrangements.

The framework applies to internally developed AI, externally procured AI, embedded AI capabilities and generative AI solutions.

## 2. Lifecycle governance principles

1. No AI system may enter production without registration and appropriate risk classification.
2. Governance requirements must be proportionate to the system's risk tier.
3. Business ownership remains accountable even when development is outsourced.
4. Independent risk and control functions must retain appropriate challenge authority.
5. Material changes require reassessment and potentially renewed approval.
6. Human oversight must be meaningful and proportionate to the consequences of AI-supported decisions.
7. Every approval must be supported by documented evidence.
8. AI systems must remain subject to monitoring throughout their operational life.

## 3. Enterprise AI lifecycle

| Stage | Governance gate | Mandatory evidence | Decision |
|---|---|---|---|
| 1. Idea and intake | Gate 1 — Proposal | Business case, intended purpose, initial AI screening | Accept, reject or request information |
| 2. Registration and classification | Gate 2 — Risk classification | AI inventory record, risk tier, system owner | Approve assessment pathway |
| 3. Design and procurement | Gate 3 — Design approval | Architecture, data assessment, vendor review, impact assessment where required | Authorise development or procurement |
| 4. Development and configuration | Gate 4 — Build assurance | Design records, data provenance, testing plan, security controls | Authorise formal validation |
| 5. Independent validation | Gate 5 — Validation | Performance, fairness, explainability, robustness and security evidence as applicable | Approve, conditionally approve or reject |
| 6. Deployment readiness | Gate 6 — Production approval | Residual risk assessment, human oversight, operational readiness and rollback plan | Authorise production release |
| 7. Operation and monitoring | Gate 7 — Continued oversight | Performance reports, incidents, control testing and periodic reviews | Continue, restrict, remediate or suspend |
| 8. Change or retirement | Gate 8 — Change/exit | Change assessment, revalidation or retirement plan, records and access closure | Approve change or retirement |

## 4. Governance decision rights

| Role | Primary accountability |
|---|---|
| Business Sponsor | Justifies the business need and expected outcomes |
| AI System Owner | Owns the system throughout its lifecycle |
| AI Governance Office | Coordinates registration, classification, governance workflow and reporting |
| Model Risk Management | Independently challenges and validates models within its mandate |
| Data Protection / Privacy | Reviews personal data processing and privacy risks |
| Cybersecurity | Assesses technical security and resilience |
| Legal and Compliance | Advises on applicable legal and regulatory obligations |
| Technology / Architecture | Ensures technical standards and operational integration |
| Executive AI Governance Committee | Decides matters within delegated enterprise authority |
| Board Risk Committee | Provides oversight of material enterprise AI risk |

Business sponsorship does not replace independent control-function review. Final approval authority must follow the bank's formally delegated authority framework.

## 5. Gate 1 — Idea and intake

Every proposed AI initiative must submit:

- Business purpose and expected value.
- Proposed users and affected stakeholders.
- Intended AI capabilities and degree of autonomy.
- Initial data requirements and sensitivity.
- Proposed vendor or internal development approach.
- Potential customer, employee and operational impacts.
- Proposed business and technical owners.

**Gate outcome:** Reject, return for clarification or proceed to registration.

## 6. Gate 2 — Registration and risk classification

The AI Governance Office ensures that the system is registered in the enterprise AI inventory.

Required information includes:

- Unique AI system identifier.
- Business owner and technical owner.
- Purpose and deployment context.
- Model or provider details.
- Data categories and processing locations.
- Human involvement and decision authority.
- Risk score and classification rationale.
- Relevant jurisdictions and regulatory screening.

Tier 3 and Tier 4 systems receive enhanced assessment and governance scrutiny. Classification must be revisited when context, functionality or exposure changes.

## 7. Gate 3 — Design and procurement approval

Before development or procurement proceeds, the responsible teams assess:

**Business and architecture**
- Solution design and intended use.
- Integration with enterprise systems.
- Dependencies and resilience.

**Data and privacy**
- Data provenance and quality.
- Lawful processing and privacy requirements.
- Data minimisation and retention.

**Security**
- Threat modelling.
- Access restrictions.
- Secure development and deployment requirements.

**Third-party assurance**
- Vendor due diligence.
- Model and data transparency.
- Contractual rights, auditability and incident notification.
- Subcontractors and downstream dependencies.
- Exit, portability and continuity arrangements.

Material gaps must be resolved or formally escalated before approval.

## 8. Gate 4 — Development and configuration assurance

Development teams must maintain:

- Version-controlled code and model artefacts.
- Documented training, tuning and configuration data.
- Data lineage and quality evidence.
- Testing datasets and evaluation criteria.
- Secure development records.
- Technical documentation.
- Identified limitations and prohibited uses.

Generative AI systems additionally require appropriate evaluation of hallucination, prompt injection, sensitive information exposure and unsafe output risks.

## 9. Gate 5 — Independent validation

Validation must be proportionate to risk and independent of the development activity where required by the bank's model risk policy.

Assessment areas may include:

- Accuracy and performance.
- Fairness and bias.
- Explainability and transparency.
- Robustness and reliability.
- Security and adversarial resilience.
- Data quality and representativeness.
- Human oversight effectiveness.
- Intended-use limitations.

Validation findings must be documented with severity, owner, remediation and closure evidence.

Unresolved material findings must prevent deployment unless an explicitly authorised exception is permitted under the bank's risk appetite and delegation framework.

## 10. Gate 6 — Production readiness

Production approval requires evidence that:

- Required governance reviews are complete.
- Residual risks have been assessed and accepted by authorised parties.
- Critical controls are implemented.
- Human oversight and escalation are operational.
- Monitoring indicators and thresholds are configured.
- Incident response and rollback procedures are tested.
- Users and operators are trained.
- Documentation and ownership records are complete.

The production release decision must be recorded with approver, date, conditions and supporting evidence.

## 11. Gate 7 — Ongoing monitoring

The AI System Owner is accountable for operational monitoring.

Monitoring should cover:

- Model and system performance.
- Data and concept drift where relevant.
- Fairness and customer impact.
- Security and privacy incidents.
- Human override and escalation patterns.
- Vendor changes and service reliability.
- Control effectiveness.
- Complaints and emerging risks.

Monitoring frequency must reflect the system's risk tier, usage and operating context.

Material incidents, unexpected behaviour or risk appetite breaches require escalation under the bank's incident and risk management processes.

## 12. Change management and reapproval

Changes requiring formal assessment include:

- Material model or prompt changes.
- New data sources or processing purposes.
- Changes to intended use or affected population.
- New integrations, tools or external dependencies.
- Significant changes in autonomy or decision authority.
- Material performance deterioration.
- Vendor or model-provider changes.
- Expansion into a new jurisdiction.

The AI Governance Office determines the required reassessment pathway with relevant control functions.

Material changes may require renewed validation and production approval before release.

## 13. Human oversight requirements

Human oversight must be designed around actual decision authority rather than nominal human involvement.

Controls should define:

- Which decisions require human review.
- What information the reviewer receives.
- Whether the reviewer can override or reject AI output.
- Required competence and training.
- Escalation routes for uncertainty or disagreement.
- Records of human intervention and override.
- Safeguards against automation bias.

For high-impact decisions, reviewers must have sufficient authority, time and information to exercise meaningful judgement.

## 14. Suspension and retirement

An AI system may require restriction or suspension when:

- Critical control failures occur.
- Material risks exceed approved risk appetite.
- Security or privacy incidents compromise safe operation.
- Performance deteriorates beyond approved thresholds.
- Intended use can no longer be justified.
- Regulatory or contractual conditions are no longer met.

Retirement requires:

- Approved decommissioning plan.
- Removal of access and integrations.
- Data retention or deletion decisions.
- Contractual and vendor closure.
- Preservation of required audit records.
- Updated enterprise inventory status.
- Confirmation of residual operational dependencies.

## 15. Governance evidence and audit trail

Each lifecycle gate must retain:

- Submission and assessment records.
- Review comments and challenge decisions.
- Approval and exception records.
- Validation and testing reports.
- Risk acceptance decisions.
- Change history and version records.
- Monitoring and incident reports.
- Retirement and closure evidence.

Records must be retained in accordance with the bank's approved retention, privacy and audit requirements.

## 16. Implementation roadmap

| Phase | Activity | Output |
|---|---|---|
| 1 | Define lifecycle stages and gates | Approved lifecycle standard |
| 2 | Assign decision rights | Governance authority matrix |
| 3 | Build intake and assessment workflows | Standardised intake process |
| 4 | Establish evidence requirements | Lifecycle evidence checklist |
| 5 | Integrate risk and technology processes | Operational approval workflow |
| 6 | Test and improve | Assurance findings and updated procedures |

## 17. Standards and regulatory alignment

This framework is informed by:

- NIST AI Risk Management Framework — Govern, Map, Measure and Manage.
- ISO/IEC 42001 — AI management system lifecycle governance and continual improvement.
- OECD AI Principles — transparency, robustness and accountability.
- Applicable AI, privacy, financial services, consumer protection and cybersecurity requirements in relevant jurisdictions.

Regulatory applicability must be assessed for each system and jurisdiction. This document is an illustrative governance design and not legal advice or a compliance certification.

## 18. Assumptions and limitations

Northstar Global Bank is fictional. This framework is a proposed operating design rather than evidence of an implemented or approved bank process. A real institution must adapt the gates, decision rights and evidence requirements to its policies, risk appetite, technology architecture and legal obligations.
