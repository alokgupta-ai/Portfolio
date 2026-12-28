# Deliverable 06 — Enterprise AI Governance Monitoring Dashboard

**Organisation:** Northstar Global Bank (fictional)  
**Function:** Enterprise AI Governance Office  
**Classification:** Illustrative monitoring and reporting framework

## 1. Purpose

This dashboard establishes an enterprise monitoring framework for oversight of AI systems across the bank.

It consolidates risk exposure, model performance, fairness, security, privacy, control effectiveness and remediation into a common reporting structure for operational teams, risk functions and executive governance committees.

The dashboard is designed to support ongoing oversight rather than replace detailed model validation, control testing or incident management systems.

## 2. Executive monitoring objectives

The AI Governance Office monitors seven areas:

1. Enterprise AI inventory and risk exposure.
2. Lifecycle approval and governance compliance.
3. Model performance and drift.
4. Fairness and customer impact.
5. Security, privacy and AI incidents.
6. Control effectiveness and remediation.
7. Governance decisions and risk acceptance.

## 3. Illustrative executive dashboard

The following values represent a simulated reporting snapshot.

| Indicator | Illustrative value | Management interpretation |
|---|---:|---|
| Registered AI systems | 42 | Enterprise inventory coverage |
| Critical-risk systems | 8 | Enhanced oversight population |
| High-risk systems | 13 | Elevated monitoring requirements |
| Systems with completed approval | 36 | Lifecycle approval progress |
| Open high/critical risks | 7 | Priority risk exposure |
| Overdue critical controls | 3 | Immediate remediation attention |
| Open AI incidents | 2 | Incident management attention |

These figures are illustrative and are not actual bank measurements.

## 4. Monitoring domain 1 — AI inventory and risk exposure

**Objective:** Maintain a reliable view of all AI systems and their enterprise risk classifications.

Key metrics:

- Total registered systems.
- Systems by risk tier.
- Systems by business function.
- Systems awaiting classification.
- Unregistered AI usage identified through monitoring.
- Systems with overdue periodic reviews.

**Escalation:** Unregistered material AI use or overdue critical-risk reviews must be escalated to the AI Governance Office.

## 5. Monitoring domain 2 — Lifecycle governance

**Objective:** Ensure systems have completed required governance gates.

Key metrics:

- Percentage of systems with complete registration.
- Percentage with approved risk assessments.
- Percentage with completed independent validation where required.
- Production systems with outstanding approval conditions.
- Material changes awaiting reassessment.
- Systems operating beyond approval scope.

**Escalation:** Production use without required approval triggers immediate review and appropriate restriction or escalation.

## 6. Monitoring domain 3 — Model performance

**Objective:** Detect model deterioration and unexpected behaviour.

Metrics may include:

- Accuracy and predictive performance.
- Precision and recall.
- False-positive and false-negative rates.
- Input-data drift.
- Concept drift.
- Model availability and reliability.
- Performance against approved baselines.

Monitoring thresholds must be model-specific and approved by the relevant model owner and risk function.

An illustrative trigger is performance deterioration greater than 5% against an approved baseline. This is not a universal threshold or regulatory requirement.

## 7. Monitoring domain 4 — Fairness and customer impact

**Objective:** Identify potential discriminatory outcomes and unintended customer harm.

Metrics may include:

- Approved group-level outcome comparisons.
- Relevant error-rate differences.
- Fairness assessment completion.
- Open fairness findings.
- Customer complaints involving AI-supported decisions.
- Human review and override patterns.

Fairness measures must be selected based on the use case, applicable law, data availability and legitimate assessment methodology.

**Escalation:** A material fairness concern requires documented investigation and appropriate independent review.

## 8. Monitoring domain 5 — Security, privacy and incidents

**Objective:** Monitor security threats and information exposure involving AI systems.

Metrics may include:

- Confirmed AI-related security incidents.
- Sensitive information exposure.
- Prompt injection findings.
- Unauthorised AI tool usage.
- Third-party AI service incidents.
- Open privacy and security remediation actions.

**Escalation:** Confirmed material data exposure or serious AI security incidents must follow the bank's incident response and regulatory notification assessment processes.

## 9. Monitoring domain 6 — Control effectiveness

**Objective:** Determine whether governance controls are operating as intended.

Metrics may include:

- Controls tested.
- Effective controls.
- Partially effective controls.
- Ineffective controls.
- Overdue control testing.
- Open remediation actions.
- Repeat control failures.

Control status must be supported by evidence and independent challenge where appropriate.

## 10. Monitoring domain 7 — Risk acceptance and governance decisions

**Objective:** Maintain accountability for material risk decisions.

Metrics may include:

- Open high and critical residual risks.
- Risks accepted under delegated authority.
- Exceptions awaiting approval.
- Expired risk acceptances.
- Overdue committee actions.
- Material issues escalated to enterprise risk governance.

Every risk acceptance must have an authorised approver, rationale, supporting evidence, expiry or review date and accountable owner.

## 11. Illustrative escalation thresholds

| Indicator | Illustrative trigger | Response |
|---|---|---|
| Model performance | More than 5% deterioration against approved baseline | Model Risk review |
| Fairness | Approved assessment threshold breached | Independent investigation |
| Data exposure | Confirmed material exposure | Immediate incident escalation |
| Governance approval | Required approval missing | Restrict or escalate deployment |
| Critical control | Overdue without approved exception | Escalate to control owner |
| Risk acceptance | Approval expired | Reassessment and escalation |
| Inventory | Material AI use not registered | Immediate registration and review |

Thresholds must be calibrated to risk appetite, model characteristics and operational baselines.

## 12. Reporting cadence and accountability

| Reporting audience | Suggested cadence | Primary reporting focus |
|---|---|---|
| AI System Owners | Continuous / monthly | Performance, incidents and operational controls |
| AI Governance Office | Monthly | Enterprise inventory, risk and remediation |
| Model Risk Committee | Monthly / quarterly | Validation, drift and model risk |
| Executive AI Governance Committee | Quarterly | Material risks, exceptions and enterprise trends |
| Board Risk Committee | Quarterly or as required | Significant exposure and risk appetite |

Material incidents and urgent risk appetite breaches must be escalated immediately rather than waiting for scheduled reporting.

## 13. Dashboard data governance

Dashboard data must have:

- Named data owners.
- Defined metric calculation methods.
- Documented source systems.
- Reporting timestamps.
- Data quality checks.
- Controlled access.
- Version history.
- Evidence supporting reported status.

The AI Governance Office should reconcile dashboard information against authoritative systems such as the AI inventory, model risk records, security incident platform and control management repository.

## 14. Implementation roadmap

| Phase | Activity | Output |
|---|---|---|
| 1 | Define governance metrics | KPI and KRI catalogue |
| 2 | Identify source systems | Data-source inventory |
| 3 | Define ownership and calculations | Metric dictionary |
| 4 | Establish reporting thresholds | Escalation framework |
| 5 | Build dashboard and validation checks | Monitoring dashboard |
| 6 | Integrate governance reporting | Committee reporting pack |

## 15. Standards alignment

The framework is informed by:

- NIST AI Risk Management Framework — continuous governance and measurement across Govern, Map, Measure and Manage.
- ISO/IEC 42001 — monitoring, performance evaluation and continual improvement.
- OECD AI Principles — accountability, transparency and responsible operation.
- Applicable financial services, privacy, cybersecurity and AI regulatory requirements.

## 16. Assumptions and limitations

Northstar Global Bank is fictional. All dashboard values and proposed thresholds are illustrative. A real institution must validate metric definitions, data sources, reporting cadence and escalation criteria against its approved policies, risk appetite and regulatory obligations.

This dashboard is a governance reporting prototype, not a live connection to enterprise systems or evidence of actual control effectiveness.
