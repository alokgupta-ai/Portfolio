# Meridian Healthcare · Overview

Fictional case study | Synthetic data | MR-01

# Meridian Healthcare | Referral audit and decision record

Fictional committee exercise by Alok Gupta. All figures are synthetic aggregate assumptions. No patient records or trained model were used.

## Decision requested
Should an AI ranking change the order of outpatient referrals? I recommend holding autonomous deployment. The clinical director owns the release decision. Operations owns queue capacity. Independent assurance checks the evidence before a new vote.

## Evidence
Of 1,000 referrals, 200 carry an independent urgent label. Among 100 urgent referrals aged 18–64 the AI misses 4. Among 100 aged 65+ it misses 16. The headline detection rate is 180/200. The absolute gap in miss rates is 12 percentage points.

I selected the 130 AI routine rankings with an existing priority flag. The simulated reviewer escalates 2 younger and 11 older urgent cases. The other 117 are routine. This assumes perfect recovery within the flagged set. Without that assumption even this result could be optimistic.

## Release test
Under the proposed workflow the miss rates are 2% and 5%. The gap passes the illustrative 5-point ceiling but the older group fails the illustrative 4% maximum per group. Thirteen additional reviews per 100 referrals need staffing. Aggregate counts cannot establish generalisability or quantify downstream waiting times.

## Shadow pilot
Keep the existing queue authoritative. Record model version, flag source, timestamps, reviewer rationale and final disposition under a coded referral ID. Restrict access to designated reviewers. Before using real data require privacy review of the purpose, retention period, access logs and applicable local rules for health data and software classification. Jurisdiction and legal status remain unresolved.

## Escalation and re-entry
Operations checks queue delays daily. Any change to actual routing triggers an immediate pilot pause, isolation of the scoring feed and a logged incident for the clinical director. Assurance reviews weekly subgroup misses, missing flags and review time. Reconcile the seven residual misses, test a new sample with uncertainty estimates and document staffing capacity before the committee votes again. Passing both thresholds alone never authorises release.

[Interactive module](index.html)
