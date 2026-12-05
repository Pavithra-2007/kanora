# KANORA

**A Japanese Language Learning Platform**

KANORA is a cross-platform Japanese language learning application designed to provide structured language education through interactive lessons, assessments, cultural resources, and AI-assisted learning.

The project is being developed with a modular architecture that separates the web application, mobile application, and backend services.

## Overview

KANORA aims to provide a unified learning experience covering:

- Japanese writing systems — Hiragana, Katakana, and introductory Kanji.
- Grammar and vocabulary learning.
- JLPT N5-oriented learning content.
- Interactive exercises and assessments.
- Japanese culture and contextual learning resources.
- AI-assisted learning support through Sakura.
- Learning progress and performance tracking.

## Architecture

The repository follows a monorepo structure with independently maintained applications and shared resources.

```text
kanora/
├── apps/
│   ├── web/              # Web application
│   ├── mobile/           # Android and iOS application
│   └── backend/          # Backend API services
│
├── packages/
│   └── shared/           # Shared types and utilities
│
├── docs/                 # Technical documentation
│
├── package.json          # Workspace configuration
├── README.md
└── .gitignore
```

*The repository is currently undergoing restructuring to establish this architecture.*

## Technology Stack

| Component | Technology |
|---|---|
| Web | Next.js, React, TypeScript |
| Mobile | React Native, Expo, TypeScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB |
| Version Control | Git, GitHub |

## Core Modules

| Module | Description |
|---|---|
| Learning | Japanese characters, vocabulary, and grammar |
| Practice | Interactive exercises and assessments |
| Explore | Japanese culture, traditions, and learning resources |
| Sakura | AI-assisted Japanese learning support |
| Progress | Learning statistics and performance tracking |

## Development Principles

- Separation of concerns across application layers.
- Reusable, platform-independent business logic.
- Centralized backend API services.
- Secure handling of application credentials.
- Consistent TypeScript contracts across applications.
- Maintainable and scalable project structure.

## Development Status

**Status:** In Development

The project is currently undergoing repository restructuring and architectural improvements. Features and integrations are being implemented incrementally.

## Getting Started

Setup instructions for individual applications will be documented after the monorepo restructuring is completed.

Refer to the respective application directories for application-specific configuration and development instructions.

## Security

- API credentials must be maintained in environment variables.
- Sensitive keys must not be committed to version control.
- Client applications must communicate with protected backend services for privileged operations.

## License

All rights reserved unless otherwise specified. Licensing details will be defined separately.

---

**KANORA** | Japanese Language Learning Platform
