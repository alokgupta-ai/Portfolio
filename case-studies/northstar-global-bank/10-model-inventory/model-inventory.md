# Model inventory reconciliation

Northstar Global Bank · 10 / 12 · Fictional scenario · Simulated evidence

## Which version produced the result?

One business use case can depend on several model versions. A release manifest must match the registry before a model can serve applications.

|Record|Version and state|Lineage|Accountable owner|
|---|---|---|---|
|UC-01 · Credit assessment|Tier 4 · 27/30|Application and verified income → referral → underwriter|Credit Risk|
|MD-01 · Referral score|1.3 · validation only|Snapshot DS-17 → features F-03 → score|Model owner|
|EX-10 · Unregistered candidate|1.4 · quarantined|Staging manifest has no signed registry match|Release manager|

## Reconciliation procedure

Before deployment and nightly thereafter compare registry ID, version, artifact digest and environment to the deployment manifest. Flag orphaned versions and stale approvals. Never substitute a prior validation report for a changed artifact.

## Exception EX-10

Disable 1.4 in staging. Preserve its manifest. Obtain provenance, supplier change notes and a fresh independent validation record. Reconcile again before closing the ticket. Neither candidate has production approval.

[Project](../index.html) · [Web version](index.html)
