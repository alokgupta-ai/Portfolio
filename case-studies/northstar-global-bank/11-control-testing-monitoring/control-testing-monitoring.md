# Control testing and monitoring

Northstar Global Bank · 11 / 12 · Fictional scenario · Simulated evidence

## When should operations intervene?

Simulated pre-release rehearsal. A failed fairness check and an unresolved version mismatch block launch even when individual controls pass.

|Control|Sample and result|Trigger|Response|
|---|---|---|---|
|FC-02 · Weekly and before release|12/100 vs 5/100 · 7 pp|Gap above 5 pp|Model Risk opens INC-11|
|Input freshness · Daily|20/20 expired records diverted|Any expired record scored|Data owner pauses scoring|
|Human review · Daily|2/40 waited over one business day|Any overdue referral|Operations diverts backlog|

## Test method

Use the same eligibility definition and observation window for both cohorts. Divide erroneous referrals by eligible applicants in each group. Missing denominators result in an inconclusive test that requires review. Retain sample IDs, query version and reviewer signature.

## Incident INC-11

Within one business day notify Credit Risk and preserve model inputs. Keep manual routing active. Investigate labels and feature changes. Independent Validation must reproduce the corrected result and verify queue recovery. Escalate unresolved issues to committee.

[Project](../index.html) · [Web version](index.html)
