# JavaScript and TypeScript

## Purpose
Guide maintainable JavaScript or TypeScript work suited to the current codebase.
## When to use it
Use when implementing or reviewing JS/TS after inspecting project scripts, configuration, and neighboring code.
## Step-by-step workflow
1. Read repository instructions, package metadata, compiler/linter settings, and affected code.
2. Identify runtime, module system, target compatibility, and existing conventions.
3. Make a focused change with clear types, names, and explicit async/error behavior.
4. Avoid dependencies unless justified; never add credentials or secret configuration.
5. Update relevant tests and documentation.
6. Run appropriate existing checks when authorized and report exact outcomes.
## Quality checklist
Types and runtime behavior agree; compatibility is preserved; errors are handled; no secrets; tests reflect behavior.
## Common mistakes
Assuming browser/Node APIs interchange; unsafe type assertions; floating promises; unnecessary packages; claiming checks not run.
## Expected output
Scoped source changes, rationale, and a truthful summary of validation.
