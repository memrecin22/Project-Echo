# PROJECT ECHO

PROJECT ECHO is an early-stage project for building a personal digital clone: a system that can represent its owner's identity, preferences, and accumulated memories over time.

## Purpose and philosophy

The project aims to keep identity and memory portable and independent of any particular AI model, vendor, or device. Models and tools may help interpret or use this information, but do not own it. Personal data belongs to the project owner and must remain separate from public project materials.

## Planned capabilities

- Structured, owner-controlled identity and communication preferences.
- A portable memory store, with clear ownership and privacy boundaries.
- Reusable skills and tools that can work with different models or devices.
- Privacy-conscious integrations, only when implemented and explicitly authorized.

These are project goals, not claims about existing functionality. No runtime, memory engine, integrations, or installation workflow is currently documented as implemented.

## Architecture and folders

```text
.
├── identity/             # Private, owner-authored identity templates
├── permissions/          # Privacy, security, and authorization rules
├── skills/               # Reusable instruction sets by domain
│   ├── research/
│   ├── planning/
│   ├── coding/
│   └── video/            # Generation, editing, scripts, storyboards, analysis
├── tools/                # Tooling and integration documentation
├── AGENTS.md             # Instructions for AI coding assistants
├── .gitignore
└── README.md
```

Identity and memory content is private and must not be added to public releases. The structure above describes the intended documentation layout; empty folders may not appear in Git until they contain files.

## Installation and usage

There is no installable application or implemented user-facing functionality yet. This repository currently provides foundational documentation and templates. Review [AGENTS.md](AGENTS.md) and [permissions/rules.md](permissions/rules.md) before contributing.

## Development roadmap

1. Confirm project ownership, identity fields, and privacy boundaries with the owner.
2. Define a portable memory format, access controls, and export/deletion behavior.
3. Build a small local-first prototype and document verified behavior.
4. Add integrations only with explicit consent and clear data-flow documentation.
5. Prepare public-release examples and audit the repository for private data.

## Privacy and security

Keep operation local by default. Obtain explicit permission before transferring data to cloud services, sending messages, or publishing content. Never commit secrets or private identity/memory data. Back up before major changes and confirm before destructive operations. See [permissions/rules.md](permissions/rules.md).

## Status

**Early development.** No functional software or integrations are asserted by this README.
