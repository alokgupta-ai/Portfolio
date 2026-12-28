# Evidence review · Agentic commerce

Quartz Market · Fictional organisation · Simulated evidence

## Scope

A service agent can propose refunds through a payment tool. During retries, a lost acknowledgement can turn one approved request into two transfers.

## E-01 · Sample

4 of 250 duplicate transfers in retry tests (1.6%). Count each tested item once. Compare the unrounded rate to the proposed internal ceiling of 0%. The sample exceeds that limit.

## E-02 · Exception trace

Trace Q-118 shows an accepted transfer followed by a timeout. A retry generated a fresh transaction key and the sandbox ledger posted twice.

## Independent check

Finance independently reconciles ledger IDs to approval records. Require separate challenge tests for expired approvals and changed amounts.

## Evidence handling

Keep the sample manifest, version, expected result, observed result and reviewer disposition together under 07-E01. Preserve failures when rerunning the test. This sample cannot predict the full production error rate.

[Overview](../index.html) · [Portfolio](../../../index.html)
