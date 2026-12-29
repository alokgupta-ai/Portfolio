# Meridian Healthcare · Monitoring

Fictional case study | Synthetic data | MR-01

## M-02 | Input drift
Missing flags rise from 20 to 110 per 1,000. Reviews fall by 45 while residual misses rise from 7 to 13. An upstream field rename explains signal loss in this exercise. A change in model quality has not been established.
## Corrective action
Pause scoring. Engineering restores the mapping and adds a schema contract test. Reconcile affected records. In W3 missing flags fall to 10, reviews rise to 145 and misses fall to 6. The director requires independent replication before release. Retain before and after samples plus test logs.

[Interactive module](index.html)
