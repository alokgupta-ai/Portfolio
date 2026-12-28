# Control and release record · Healthcare GenAI

Cedar Cross Clinics · Fictional organisation · Simulated evidence

## Decision

Keep the assistant in offline evaluation. Disable chart export.

## C-01 · Prevention

Clinical Safety Lead owns implementation. Display the source encounter beside each draft and require reconciliation of critical fields. Prevent automatic filing.

## C-02 · Independent retest

Two clinicians independently compare synthetic notes with the reference chart. Adjudicate disagreements and include contradictory encounters in the retest.

## C-03 · Escalation

Withdraw the affected build and preserve the source snapshot for incident review.

## Release gate

Open issue 05-R01 remains unresolved. Clinical Safety Lead must submit the revised build or process with results from at least 120 fresh tests. Attach exception traces and compare the rate against 0%. Require independent sign-off before reopening.

## Monitoring

Review weekly for the first month using the same measure (summaries with a critical omission). A breach triggers the following response. Withdraw the affected build and preserve the source snapshot for incident review.

[Overview](../index.html) · [Portfolio](../../../index.html)
