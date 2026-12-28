# NORTHSTAR GLOBAL BANK
# ENTERPRISE AI INVENTORY & RISK CLASSIFICATION FRAMEWORK

**Document ID:** NGB-AIG-FRM-003
**Version:** 1.0
**Owner:** Enterprise AI Governance Office
**Approval Authority:** Executive AI Governance Committee
**Classification:** Illustrative Internal Framework

---

## 1. Executive Overview

An enterprise cannot govern AI systems it cannot identify.

Northstar Global Bank requires a centralised AI inventory and consistent risk classification methodology to establish visibility over AI systems throughout their lifecycle.

This framework establishes:
- A central enterprise AI inventory.
- Mandatory AI system registration requirements.
- A structured risk assessment methodology.
- Inherent and residual risk evaluation.
- Risk-tier allocation and approval requirements.
- Ongoing inventory maintenance and reassessment.

The framework covers internally developed, externally procured and embedded AI capabilities.

## 2. Objectives

1. Establish enterprise-wide visibility of AI systems.
2. Identify accountable business and technical owners.
3. Understand intended purposes and affected stakeholders.
4. Assess inherent AI risks consistently.
5. Determine appropriate governance controls.
6. Record residual risks and approval decisions.
7. Support regulatory reporting, assurance and auditability.

## 3. Enterprise AI Inventory Operating Model

### 3.1 Registration triggers

Registration is mandatory when:
- A business unit proposes a new AI use case.
- An AI-enabled product is procured.
- An existing system introduces material AI functionality.
- A model is materially modified or repurposed.
- A third-party provider changes a material model or service.
- An employee or business team identifies an unauthorised AI application.

### 3.2 Mandatory inventory fields

| Field | Required Information |
|---|---|
| AI System ID | Unique enterprise identifier |
| System Name | Official AI system name |
| Business Purpose | Intended business objective |
| Business Unit | Accountable organisational unit |
| Business Owner | Named accountable individual |
| Model Owner | Technical model accountability |
| Provider | Internal team or external provider |
| AI Capability | Predictive, GenAI, agentic or other |
| Deployment Type | Internal, cloud, third-party or hybrid |
| Data Classification | Public, internal, confidential or restricted |
| Data Sources | Relevant input and training sources |
| Affected Stakeholders | Customers, employees or other groups |
| Autonomy Level | Advisory, decision-support or autonomous |
| Risk Classification | Approved enterprise risk tier |
| Assessment Status | Not started, in progress or approved |
| Approval Status | Pending, approved, rejected or suspended |
| Controls | Required and implemented safeguards |
| Monitoring Owner | Responsible monitoring function |
| Review Date | Next scheduled assessment |
| Lifecycle Status | Proposed, development, production or retired |

## 4. Risk Classification Methodology

Northstar shall evaluate each AI use case through a documented risk assessment.

The assessment considers both the nature of the AI system and its intended operating context.

### 4.1 Assessment dimensions

Each dimension receives a score from 1 to 5.

**A. Impact on individuals and stakeholders**

1 – Negligible impact  
2 – Limited inconvenience  
3 – Material operational or customer impact  
4 – Significant financial or personal impact  
5 – Severe or potentially systemic impact

**B. Financial and operational exposure**

1 – Minimal exposure  
2 – Limited business disruption  
3 – Material operational or financial exposure  
4 – Significant financial or operational consequences  
5 – Critical enterprise or systemic consequences

**C. Data sensitivity and privacy**

1 – Public or non-sensitive information  
2 – Low sensitivity  
3 – Confidential business information  
4 – Sensitive personal or financial information  
5 – Highly sensitive information or extensive privacy exposure

**D. Fairness and discrimination**

1 – No meaningful differential impact identified  
2 – Limited potential for differential outcomes  
3 – Meaningful fairness concerns requiring testing  
4 – Significant potential for discriminatory outcomes  
5 – Severe or persistent discriminatory impact potential

**E. Autonomy and human oversight**

1 – Informational assistance only  
2 – Human-reviewed recommendations  
3 – Material decision support  
4 – Automated decisions with limited intervention  
5 – Autonomous consequential actions without meaningful oversight

**F. Security and misuse exposure**

1 – Limited exposure  
2 – Basic misuse potential  
3 – Material attack or misuse surface  
4 – Significant security or adversarial exposure  
5 – Critical security or systemic misuse potential

### 4.2 Scoring methodology

Each dimension is scored between 1 and 5.

**Indicative aggregate score:**

Risk Score = Sum of six dimension scores.

Minimum score: 6  
Maximum score: 30

| Score | Internal Risk Tier | Indicative Treatment |
|---|---|---|
| 6–10 | Tier 1 – Low | Standard governance controls |
| 11–17 | Tier 2 – Moderate | Documented assessment and monitoring |
| 18–24 | Tier 3 – High | Enhanced review and independent challenge |
| 25–30 | Tier 4 – Critical | Executive-level scrutiny and restrictive approval |

The numerical score is a prioritisation aid. It does not replace professional judgement, mandatory regulatory classification or legal assessment.

### 4.3 Override criteria

Regardless of aggregate score, escalation to enhanced review is mandatory where:

- Applicable law imposes specific high-risk or prohibited-use requirements.
- The system makes or materially influences consequential customer decisions.
- Significant discrimination or fundamental-rights concerns are identified.
- The system can execute material financial transactions autonomously.
- Critical security vulnerabilities or unacceptable residual risks exist.
- A material incident reveals previously unidentified exposure.

A legal or regulatory prohibition cannot be overridden by an internal approval.

## 5. Northstar AI Inventory – Illustrative Use Cases

The following assessments demonstrate how the methodology could be applied.

| AI Use Case | Impact | Financial | Privacy | Fairness | Autonomy | Security | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| AI Credit Assessment | 5 | 5 | 4 | 5 | 4 | 4 | 27 |
| Customer Service GenAI | 3 | 3 | 4 | 3 | 2 | 4 | 19 |
| Employee GenAI Copilots | 2 | 2 | 4 | 2 | 2 | 4 | 16 |
| AI Fraud Detection | 4 | 5 | 4 | 4 | 4 | 5 | 26 |

### 5.1 AI-powered Credit Assessment

**Indicative tier:** Tier 4 – Critical

Key risks:
- Discriminatory credit outcomes.
- Biased or unrepresentative training data.
- Inadequate explanation of credit decisions.
- Unfair treatment of vulnerable customer groups.
- Excessive reliance on automated recommendations.

Priority controls:
- Independent model validation.
- Fairness testing across relevant customer groups.
- Explainability and decision documentation.
- Human review and appeal mechanisms.
- Continuous outcome monitoring.

### 5.2 Customer Service GenAI

**Indicative tier:** Tier 3 – High

Key risks:
- Incorrect or misleading customer responses.
- Disclosure of confidential information.
- Prompt injection and malicious inputs.
- Unauthorised commitments or financial guidance.

Priority controls:
- Approved knowledge sources.
- Retrieval and output validation controls.
- Customer data protection.
- Human escalation for sensitive interactions.
- Response quality and incident monitoring.

### 5.3 Employee GenAI Copilots

**Indicative tier:** Tier 2 – Moderate

Key risks:
- Leakage of internal or customer information.
- Unverified AI-generated content.
- Intellectual property concerns.
- Unauthorised use of external tools.

Priority controls:
- Approved enterprise AI environments.
- Data loss prevention.
- Employee training and usage guidelines.
- Output verification.
- Usage logging and monitoring.

### 5.4 AI-powered Fraud Detection

**Indicative tier:** Tier 4 – Critical

Key risks:
- False positives and false negatives.
- Unfair treatment of customers.
- Adversarial manipulation.
- Model drift and evolving fraud patterns.
- Unjustified transaction restrictions.

Priority controls:
- Independent performance validation.
- False-positive and false-negative monitoring.
- Human escalation and review.
- Adversarial resilience testing.
- Continuous drift monitoring.

These are illustrative initial assessments. Final classification requires validated evidence and review by accountable risk specialists.

## 6. Governance Approval Requirements

| Risk Tier | Minimum Governance Requirements |
|---|---|
| Tier 1 | Business owner approval and standard control review |
| Tier 2 | Documented AI risk assessment and AI Governance Office review |
| Tier 3 | Enhanced multidisciplinary review and independent challenge |
| Tier 4 | Executive AI Governance Committee approval and documented residual-risk acceptance |

All tiers require registration and lifecycle monitoring.

Approval requirements must also reflect applicable legal obligations and sector-specific requirements.

## 7. Inventory Lifecycle Workflow

1. Business team identifies an AI use case.
2. Business owner submits registration.
3. AI Governance Office validates inventory completeness.
4. Risk specialists conduct initial screening.
5. Risk assessment determines inherent risk.
6. Control owners define mitigation measures.
7. Residual risk is assessed and documented.
8. Designated authority approves, rejects or escalates.
9. Approved systems enter production monitoring.
10. Material changes trigger reassessment.
11. Retired systems are formally decommissioned.

## 8. Inherent and Residual Risk

**Inherent risk:** Exposure before considering implemented controls.

**Residual risk:** Remaining exposure after assessing control design and effectiveness.

A lower residual risk rating must be supported by evidence that controls are implemented and operating effectively.

Control existence alone is not proof of effectiveness.

## 9. Ownership and Accountability

| Function | Accountability |
|---|---|
| Business Owner | Accuracy of business purpose and use-case information |
| Model Owner | Model documentation and technical performance |
| AI Governance Office | Inventory integrity and classification coordination |
| Risk Management | Independent assessment and challenge |
| Information Security | Security and resilience assessment |
| Privacy Office | Privacy and data protection assessment |
| Legal and Compliance | Applicable legal and regulatory requirements |
| Executive AI Governance Committee | Approval and escalation decisions |
| Internal Audit | Independent assurance |

## 10. Monitoring and Reassessment

Reassessment is required:
- At least annually for active systems.
- Following material model or data changes.
- Following changes in intended purpose or deployment context.
- Following significant incidents.
- Following relevant regulatory changes.
- When monitoring indicates deteriorating performance or control effectiveness.

The inventory must maintain an auditable record of changes and approval decisions.

## 11. Governance Performance Indicators

| Indicator | Purpose |
|---|---|
| Inventory coverage | Registered AI systems versus identified systems |
| Ownership completeness | Systems with accountable business and model owners |
| Assessment completion | Systems with current risk assessments |
| Approval compliance | Production systems with required approvals |
| High-risk review completion | Enhanced reviews completed on time |
| Overdue reassessments | Assessments past review date |
| Open critical findings | Unresolved critical AI control issues |
| Incident trends | AI-related incidents and recurring themes |

Targets should be approved by the Executive AI Governance Committee based on the bank's risk appetite and operating baseline.

## 12. Limitations and Design Considerations

- Aggregate scoring can conceal a severe risk in an individual dimension.
- The scoring model requires calibration and periodic validation.
- Risk assessments are context-dependent.
- Regulatory classifications must be evaluated separately.
- Model-level and use-case-level risks may differ.
- Third-party AI systems require evidence-based due diligence.
- Residual risk must not be reduced solely through subjective judgement.

## Reference Alignment

This framework is informed by:
- NIST AI Risk Management Framework.
- ISO/IEC 42001.
- OECD AI Principles.
- EU AI Act, where applicable.
- Relevant banking, privacy and cybersecurity obligations.

**Document status:** Illustrative enterprise framework, Version 1.0.

Northstar Global Bank is fictional. This is a proposed consulting design and not a real client implementation.
