# PROJECT ECHO — Assistant Instructions

## Project

PROJECT ECHO is its owner's personal digital clone infrastructure project. Its goal is to represent identity and memory in portable forms that remain independent of AI models and devices. AI assistants are development tools; they are not the owner and must not fabricate the owner's identity, preferences, memories, or experiences.

## Owner and project information

- Owner: **not yet specified in this repository; ask the owner before recording a name or personal details.**
- Project information and public-facing documentation: repository root and its documentation folders.
- Identity templates: `identity/` (private, owner-authored; placeholders only until supplied).
- Memory: no memory engine or populated memory store is currently implemented. Do not infer or invent memories. If a memory system is later added, document its format, storage location, access, export, and deletion behavior.
- Tools and reusable resources: `tools/` and `skills/`, respectively.
- Permissions: `permissions/rules.md`.

## Required workflow

1. Read this file before working.
2. Inspect the repository, relevant files, and current status before editing.
3. Preserve existing work. Do not delete or replace existing content without the owner's permission.
4. Do not claim features, tools, or integrations exist unless their implementation is present and verified.
5. Explain significant changes and keep documentation synchronized with code.
6. Never expose private identity or memory data in output, logs, examples, or public materials.
7. Follow `permissions/rules.md`; obtain confirmation for destructive actions and external sharing.

## Coding and documentation conventions

- Prefer clear, maintainable, documented changes with narrow scope.
- Keep private data out of source control; use safe placeholders in examples.
- Describe only behavior that exists. Label proposals and roadmap items as planned.
- Update relevant docs when implementation or data flows change.
- Do not add dependencies, credentials, or external services without documenting why and how data is handled.

## Before making changes

Inspect the file tree and read relevant files first. Check repository status and existing conventions when Git is available. Identify private data and avoid displaying it unnecessarily. If a change could destroy data, publish content, send a message, or transfer private data, stop and obtain the required explicit confirmation.
