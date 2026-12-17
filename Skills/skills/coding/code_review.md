# Code Review

## Purpose
Assess changes for correctness, regressions, security, maintainability, and scope.
## When to use it
Use before accepting or merging a change, or when asked to review code.
## Step-by-step workflow
1. Read repository instructions and understand the intended behavior.
2. Inspect the complete diff and relevant surrounding code.
3. Trace changed paths for bugs, compatibility issues, data exposure, and failure cases.
4. Check tests and documentation against actual behavior.
5. Prioritize findings by severity and cite exact files/lines; distinguish findings from questions.
6. Report missing validation and assumptions without inventing defects.
## Quality checklist
Findings are actionable, evidence-based, prioritized, scoped, and include impact; secrets are not repeated.
## Common mistakes
Focusing on style over correctness; flagging speculation as a bug; missing side effects; approving based only on tests.
## Expected output
Prioritized findings first, then open questions, validation gaps, and a concise summary.
