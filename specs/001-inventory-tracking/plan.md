# Implementation Plan: Personal Home Appliance Inventory

**Branch**: `001-inventory-tracking` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

## Summary

Build a private, single-owner web app for recording household appliances and
their identifying, location, purchase, and warranty details. Use a single
TypeScript web application with a local SQLite database. Derive warranty status
from the saved end date, and scope every inventory read and change to the
authenticated owner.

## Technical Context

**Language/Version**: TypeScript on Node.js 26 LTS; select current compatible
stable framework and package versions when implementation begins.

**Primary Dependencies**: Next.js App Router and React; Prisma ORM with SQLite;
Vitest for unit and database tests; Playwright for browser-level acceptance tests.

**Storage**: SQLite database file on persistent private storage. Use Prisma
migrations and restrict database-file access to the application.

**Testing**: Vitest for domain and database tests; Playwright for appliance
creation, editing, search, filters, warranty status, and owner-access flows.

**Target Platform**: Responsive web browsers backed by a Node.js server with
persistent local storage. Local testing uses a development-only owner context
and binds the server to localhost; production requires a configured owner
authentication provider.

**Project Type**: Single-project web application.

**Performance Goals**: In a task-based test with 1,000 appliance records, owners
locate a named appliance and read its details in under 10 seconds, as required
by SC-002.

**Constraints**: One owner and one private inventory; one appliance per record;
no sharing, stock movement, warranties integration, reminders, receipt/photo
uploads, maintenance history, barcode scanning, or external integrations.
Owner-only authentication must be configured by the deployment.

**Scale/Scope**: One private inventory with at least 1,000 appliance records;
record details, purchase and warranty dates, search, category/location filters,
and disposed status.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Status: Not evaluable.** `.specify/memory/constitution.md` contains unfilled
  template placeholders instead of project principles or governance rules. No
  principles have been inferred or invented for this plan.
- The single-owner scope and single-app architecture follow the feature
  assumptions, but formal constitutional compliance cannot be confirmed until
  the constitution is completed.
- Resolve the constitution before treating this gate as a formal compliance sign-off.

## Project Structure

### Documentation (this feature)

```text
specs/001-inventory-tracking/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-contract.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── inventory/
│   ├── appliances/
│   └── actions/
├── components/
└── lib/
    ├── auth/
    ├── db/
    └── appliances/

prisma/
└── migrations/

tests/
├── unit/
├── integration/
└── e2e/
```

**Structure Decision**: Use one Next.js application so appliance views and
server-side mutations share one deployable project. Keep identity resolution,
database access, and appliance rules in server-only modules. Store the database
file in persistent private storage; do not use ephemeral serverless storage.
Allow the development owner context only outside production and only when
explicitly configured; fail closed in production until real authentication is
provided.

## Complexity Tracking

No complexity items can be assessed under the unfilled project constitution.
