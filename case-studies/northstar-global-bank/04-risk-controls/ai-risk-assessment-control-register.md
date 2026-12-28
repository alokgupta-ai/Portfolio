# Deliverable 04 — AI Risk Assessment & Control Register

**Organisation:** Northstar Global Bank (fictional)  
**Sector:** Banking & Financial Services  
**Classification:** Illustrative enterprise governance framework

## 1. Purpose

This register translates the AI risks identified through the Enterprise AI Inventory & Risk Classification Framework into specific control objectives, accountable owners, implementation evidence and assurance activities.

It covers four illustrative AI systems:

1. AI-powered credit assessment
2. Customer service GenAI
3. Employee GenAI copilots
4. AI-powered fraud detection

The register is designed to support risk ownership throughout the AI lifecycle.

## 2. Risk assessment methodology

The enterprise AI risk tier is determined using the six dimensions established in Deliverable 03:

- Impact on individuals and customers
- Financial and operational impact
- Regulatory and legal exposure
- Data sensitivity
- Model complexity and autonomy
- Scale and reach

The aggregate score determines the initial enterprise risk tier:

| Score | Risk tier |
|---|---|
| 6–10 | Tier 1 — Low |
| 11–17 | Tier 2 — Moderate |
| 18–24 | Tier 3 — High |
| 25–30 | Tier 4 — Critical |

This enterprise classification is distinct from the likelihood × impact assessment used to evaluate individual risk events.

For individual risks:

- Likelihood: 1 (Rare) to 5 (Almost Certain)
- Impact: 1 (Insignificant) to 5 (Severe)
- Inherent risk score: Likelihood × Impact
- Residual risk: reassessed after considering implemented and tested controls.

Illustrative bands: 1–4 Low, 5–9 Moderate, 10–16 High and 17–25 Critical. These are internal design assumptions and require calibration against the bank's approved risk appetite.

## 3. Enterprise AI risk register

| Risk ID | AI system | Risk event | Inherent score | Key control response |
|---|---|---|---:|---|
| CR-01 | Credit assessment | Discriminatory outcomes across customer groups | 20 | Fairness testing and independent validation |
| CR-02 | Credit assessment | Model drift produces unreliable credit decisions | 16 | Continuous performance monitoring |
| CR-03 | Credit assessment | Decisions cannot be adequately explained | 16 | Explainability and decision documentation |
| CR-04 | Credit assessment | Unauthorised or inaccurate data affects decisions | 20 | Data lineage and quality controls |
| CR-05 | Customer GenAI | Hallucinated or misleading customer guidance | 16 | Grounding, testing and human escalation |
| CR-06 | Customer GenAI | Prompt injection manipulates model behaviour | 20 | Input filtering and adversarial testing |
| CR-07 | Customer GenAI | Confidential information is disclosed | 20 | Data-loss prevention and access controls |
| CR-08 | Employee copilots | Sensitive business data enters unapproved tools | 16 | Approved-tool policy and DLP |
| CR-09 | Employee copilots | Employees over-rely on inaccurate AI outputs | 12 | User literacy and human verification |
| CR-10 | Fraud detection | False positives unfairly block legitimate activity | 16 | Performance monitoring and appeal process |
| CR-11 | Fraud detection | Fraudulent transactions are missed | 20 | Detection effectiveness monitoring |
| CR-12 | Fraud detection | Adversarial behaviour evades detection | 20 | Threat monitoring and red-team testing |

Scores are illustrative inherent risk ratings. They are not measured bank outcomes.

## 4. Risk and control specifications

### CR-01 — Credit decision bias

**Risk:** The credit model produces systematically different outcomes across relevant customer groups.

**Control objective:** Ensure lending decisions are fair and discriminatory patterns are identified and addressed.

**Controls:**
- FC-01: Conduct pre-deployment fairness assessments using legally permissible and appropriately governed data.
- FC-02: Monitor relevant outcome and error-rate differences across approved customer segments.
- FC-03: Require independent review of material fairness concerns before deployment.

**Control type:** Preventive and detective  
**Owner:** Model Risk Management  
**Evidence:** Fairness assessment, validation report and remediation log  
**Frequency:** Before deployment and quarterly  
**Testing:** Review methodology, reproduce sample calculations and verify issue closure.

### CR-02 — Credit model drift

**Risk:** Changes in customer behaviour or economic conditions reduce model reliability.

**Control objective:** Detect performance deterioration before it causes unacceptable decisions.

**Controls:**
- FC-04: Monitor model performance and input-data drift.
- FC-05: Define approved retraining and revalidation triggers.
- FC-06: Maintain rollback and suspension procedures.

**Owner:** Model Owner and Model Risk Management  
**Evidence:** Monitoring reports, validation records and change approvals  
**Frequency:** Monthly or more frequently where risk warrants.

### CR-03 — Insufficient explainability

**Risk:** The bank cannot provide meaningful explanations for material AI-supported credit decisions.

**Controls:**
- FC-07: Maintain model documentation and explainability assessments.
- FC-08: Validate explanation quality for representative decisions.
- FC-09: Maintain decision records and appropriate customer explanation processes.

**Owner:** Credit Risk and Model Risk Management  
**Evidence:** Explainability report and decision audit trail  
**Frequency:** Before deployment and following material changes.

### CR-04 — Data quality and provenance

**Risk:** Inaccurate, incomplete or improperly sourced data compromises credit decisions.

**Controls:**
- FC-10: Document approved data sources and lineage.
- FC-11: Apply data quality validation and access restrictions.
- FC-12: Review data changes and resolve material anomalies.

**Owner:** Chief Data Office and Data Owner  
**Evidence:** Data lineage records, quality reports and access logs  
**Frequency:** Continuous monitoring with periodic review.

### CR-05 — GenAI hallucination

**Risk:** Customer service GenAI generates inaccurate or misleading information.

**Controls:**
- GC-01: Ground responses in approved and maintained knowledge sources.
- GC-02: Test factual accuracy and response quality across representative scenarios.
- GC-03: Escalate sensitive or uncertain queries to trained human staff.

**Owner:** Customer Experience and AI Product Owner  
**Evidence:** Evaluation results, escalation logs and approved knowledge-base records  
**Frequency:** Pre-deployment and monthly evaluation.

### CR-06 — Prompt injection

**Risk:** Malicious or manipulated inputs bypass intended model instructions.

**Controls:**
- GC-04: Apply input validation and instruction-boundary protections.
- GC-05: Conduct adversarial testing and red-team exercises.
- GC-06: Restrict model permissions and tool execution capabilities.

**Owner:** Cybersecurity and AI Engineering  
**Evidence:** Security test reports and remediation records  
**Frequency:** Before release and after material changes.

### CR-07 — GenAI data leakage

**Risk:** Customer or confidential information is exposed through prompts, outputs or connected services.

**Controls:**
- GC-07: Enforce data classification and DLP controls.
- GC-08: Restrict access to approved data sources.
- GC-09: Monitor sensitive-data exposure and maintain incident response procedures.

**Owner:** Information Security and Data Protection  
**Evidence:** DLP alerts, access logs and incident records  
**Frequency:** Continuous monitoring.

### CR-08 — Employee copilot misuse

**Risk:** Employees submit confidential information to unauthorised AI services.

**Controls:**
- EC-01: Maintain an approved AI tools register.
- EC-02: Apply access restrictions and technical DLP safeguards.
- EC-03: Provide mandatory responsible AI training.

**Owner:** IT Security and HR Learning  
**Evidence:** Approved-tool register, access logs and training records  
**Frequency:** Continuous controls with quarterly review.

### CR-09 — Employee over-reliance

**Risk:** Employees accept inaccurate AI-generated content without appropriate verification.

**Controls:**
- EC-04: Define human verification requirements for material business outputs.
- EC-05: Train employees to recognise limitations and potential errors.
- EC-06: Monitor incidents and recurring misuse patterns.

**Owner:** Business Function Heads and AI Literacy Lead  
**Evidence:** Training completion, quality reviews and incident records  
**Frequency:** Quarterly.

### CR-10 — Fraud detection false positives

**Risk:** Legitimate transactions are incorrectly flagged or delayed.

**Controls:**
- FD-01: Monitor false-positive rates and customer impact.
- FD-02: Provide human review and escalation for disputed decisions.
- FD-03: Validate threshold changes before implementation.

**Owner:** Fraud Operations  
**Evidence:** Performance reports, review logs and change approvals  
**Frequency:** Continuous monitoring.

### CR-11 — Fraud detection false negatives

**Risk:** Fraudulent activity is not detected by the AI system.

**Controls:**
- FD-04: Monitor detection effectiveness against confirmed fraud outcomes.
- FD-05: Conduct scenario testing and independent model validation.
- FD-06: Escalate material deterioration in detection performance.

**Owner:** Fraud Risk and Model Risk Management  
**Evidence:** Validation reports, fraud outcome analysis and alerts  
**Frequency:** Monthly or according to risk.

### CR-12 — Adversarial evasion

**Risk:** Malicious actors adapt behaviour to evade fraud detection.

**Controls:**
- FD-07: Conduct adversarial scenario testing.
- FD-08: Monitor emerging fraud patterns and suspicious model inputs.
- FD-09: Maintain controlled model updates and incident response.

**Owner:** Fraud Intelligence and Cybersecurity  
**Evidence:** Threat reports, red-team results and remediation records  
**Frequency:** Quarterly and following material incidents.

## 5. Control assurance requirements

Every control must be assessed for:

**Design effectiveness**
- Does the control address the identified risk?
- Is the control sufficiently specific and measurable?
- Is ownership clearly assigned?
- Is the control proportionate to the risk?

**Operating effectiveness**
- Was the control performed as scheduled?
- Is evidence available and reliable?
- Were exceptions identified and resolved?
- Is there evidence of consistent operation?

Control test outcomes:

- Effective
- Partially Effective
- Ineffective
- Not Tested

Failed controls require a documented remediation owner, target date, compensating measures and escalation route.

## 6. Key Risk Indicators and escalation

The following are illustrative thresholds for governance design. They must be calibrated to approved risk appetite and validated against operational baselines.

| KRI | Illustrative trigger | Response |
|---|---|---|
| Model performance drift | Deterioration greater than 5% against approved baseline | Model Risk review |
| Fairness deviation | Approved fairness threshold breached | Independent assessment and escalation |
| GenAI factual accuracy | Evaluation score below approved minimum | Restrict or suspend affected capability |
| Sensitive data leakage | Any confirmed material exposure | Immediate incident escalation |
| Fraud detection effectiveness | Material deterioration against baseline | Fraud Risk investigation |
| Control completion | Critical control overdue | Escalate to control owner and governance office |

A confirmed serious incident or material control failure must follow the bank's incident classification and escalation procedures. Numerical thresholds do not replace professional judgement.

## 7. Risk acceptance and escalation

- Low and Moderate residual risks: acceptance by the designated business risk owner within delegated authority.
- High residual risks: formal review by the relevant risk function and approval under the bank's risk delegation framework.
- Critical residual risks: escalation to the Executive AI Governance Committee and the appropriate enterprise risk authority.
- Risks exceeding approved risk appetite must not be treated as acceptable merely because a business owner supports deployment.

All acceptance decisions must document rationale, evidence, compensating controls, accountable approver and review date.

## 8. Governance reporting

The AI Governance Office consolidates:

- Open high and critical AI risks
- Control effectiveness and overdue remediation
- Material model performance and fairness alerts
- AI-related security and privacy incidents
- Risk acceptance exceptions
- Trends across business units and AI use cases

Material issues are escalated through the established enterprise risk governance structure.

## 9. Implementation roadmap

| Phase | Activity | Output |
|---|---|---|
| 1 | Identify and document AI risks | Risk register |
| 2 | Assign control owners | Accountability matrix |
| 3 | Define and implement controls | Control library |
| 4 | Establish evidence and monitoring | KRI dashboard |
| 5 | Test control effectiveness | Assurance reports |
| 6 | Remediate and report | Governance reporting pack |

## 10. Standards and regulatory alignment

The framework is informed by:

- NIST AI Risk Management Framework — Govern, Map, Measure and Manage.
- ISO/IEC 42001 — AI management system governance and continual improvement.
- OECD AI Principles — responsible stewardship, transparency and accountability.
- Applicable data protection, financial services, consumer protection and AI regulations in relevant jurisdictions.

Applicability must be determined for each system and jurisdiction. This illustrative framework is not legal advice, a regulatory interpretation or a certification of compliance.

## 11. Limitations and assumptions

Northstar Global Bank is fictional. Risk scores, controls and thresholds are illustrative design assumptions. A real bank must validate them against its actual systems, threat environment, data, risk appetite, operating model and regulatory obligations.
