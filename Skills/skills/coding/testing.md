# Testing

## Purpose
Choose checks that provide useful evidence about intended behavior.
## When to use it
Use when changing behavior, fixing defects, or assessing a project's validation.
## Step-by-step workflow
1. Inspect existing test conventions, scripts, dependencies, and project instructions.
2. Identify changed behavior, boundaries, failure paths, and compatibility concerns.
3. Select focused tests at the appropriate level; avoid redundant or brittle checks.
4. Add synthetic fixtures and keep private data and credentials out of tests.
5. Run checks that are available and authorized; record command and outcome.
6. If checks cannot run, state why and what remains unverified.
## Quality checklist
Tests target behavior; include relevant edge cases; are deterministic and isolated; use no private data; results are reported truthfully.
## Common mistakes
Testing implementation details only, flaky timing, broad snapshots, changing production behavior solely to satisfy a weak test.
## Expected output
Test changes plus a short validation report identifying passed, failed, skipped, and unavailable checks.
