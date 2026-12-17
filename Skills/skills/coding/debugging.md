# Debugging

## Purpose
Find and fix defects through evidence rather than guesswork.
## When to use it
Use when behavior differs from expectations, an error occurs, or a regression is suspected.
## Step-by-step workflow
1. Read project instructions and reproduce the issue safely.
2. Record expected versus actual behavior, environment, and exact error details without exposing secrets.
3. Reduce the issue to the smallest failing case and identify recent relevant changes.
4. Form a testable hypothesis; inspect code, logs, and state needed to evaluate it.
5. Make the smallest justified fix and add a regression check where appropriate.
6. Re-run targeted checks and confirm nearby behavior remains intact.
7. Explain root cause, fix, evidence, and any unresolved uncertainty.
## Quality checklist
Reproducible evidence; root cause distinguished from symptom; minimal fix; regression coverage; privacy-safe diagnostics.
## Common mistakes
Changing several things at once, logging credentials, masking symptoms, skipping reproduction, overstating certainty.
## Expected output
Issue summary, reproduction, root cause, fix, checks, and remaining risks.
