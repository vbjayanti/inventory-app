---
description: "Implementation tasks for the personal home appliance inventory"
---

# Tasks: Personal Home Appliance Inventory

**Input**: Design documents from `specs/001-inventory-tracking/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui-contract.md`

**Tests**: Include focused unit, database, and browser tests for the requested local testing workflow.

**Organization**: Tasks are grouped by user story so each increment can be implemented and verified independently.

## Phase 1: Setup

**Purpose**: Initialize the application and its development/test tooling.

- [X] T001 Create the Next.js TypeScript application manifest and base configuration in `package.json`, `tsconfig.json`, `next.config.ts`, and `src/app/layout.tsx`; include scripts for development, build, unit tests, and Playwright.
- [X] T002 [P] Add Node, Next.js, environment, SQLite, and generated-file exclusions to `.gitignore`; add a non-secret local configuration example in `.env.example`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish database access, local owner context, and shared application structure before story work.

- [X] T003 Configure Prisma with SQLite and a reusable server-side client in `prisma/schema.prisma`, `prisma.config.ts`, and `src/lib/db/prisma.ts`; read the database path from environment configuration.
- [X] T004 [P] Implement a local-only owner context in `src/lib/auth/owner.ts` using `LOCAL_OWNER_ID`; require it to be explicitly configured, fail closed when absent, and refuse local-owner mode when `NODE_ENV` is production.
- [X] T005 [P] Create the shared responsive application shell, navigation, and global styles in `src/app/layout.tsx`, `src/app/globals.css`, and `src/components/app-shell.tsx`.

**Checkpoint**: The app starts locally, opens the SQLite database, and has no implicit production identity fallback.

---

## Phase 3: User Story 1 - Record Home Appliances (Priority: P1) 🎯 MVP

**Goal**: Create, view, update, and dispose personal appliance records that persist between sessions.

**Independent Test**: Create an appliance, reload the app, verify its details, update it, and mark it disposed while retaining its record.

### Tests for User Story 1

- [X] T006 [US1] Add database integration tests for owner-scoped appliance creation, update, persistence, and disposal in `tests/integration/appliance-records.test.ts`.

### Implementation for User Story 1

- [X] T007 [US1] Define and migrate the Owner and base Appliance models in `prisma/schema.prisma` and `prisma/migrations/`; implement the canonical constraints from `data-model.md` for `Owner.id`, `Owner.identity_subject`, `Owner.created_at`, `Appliance.id`, `Appliance.owner_id`, `Appliance.name`, `Appliance.category`, `Appliance.location`, `Appliance.brand`, `Appliance.model`, `Appliance.serial_number`, `Appliance.notes`, `Appliance.status`, `Appliance.created_at`, and `Appliance.updated_at`.
- [X] T008 [US1] Implement owner-scoped create, list, detail, update, and dispose operations in `src/lib/appliances/repository.ts`; require the authenticated owner ID for every query and mutation.
- [X] T009 [US1] Implement current inventory, create/edit forms, appliance detail, and disposed-record views in `src/app/inventory/page.tsx`, `src/app/inventory/new/page.tsx`, `src/app/inventory/[applianceId]/page.tsx`, `src/app/inventory/[applianceId]/edit/page.tsx`, and `src/app/actions/appliances.ts`.

**Checkpoint**: A single local owner can create, reopen, edit, and dispose appliance records.

---

## Phase 4: User Story 2 - Keep Purchase and Warranty Details (Priority: P1)

**Goal**: Save purchase and warranty dates and display the correct warranty status.

**Independent Test**: Verify active, expired, unknown, and invalid-date cases using appliance forms and detail views.

### Tests for User Story 2

- [X] T010 [US2] Add unit tests for warranty status date boundaries and date validation in `tests/unit/warranty.test.ts`, including end date equal to today and end date before purchase date.

### Implementation for User Story 2

- [X] T011 [US2] Add the optional purchase and warranty date fields and migration in `prisma/schema.prisma` and `prisma/migrations/`; implement `data-model.md` rules for `Appliance.purchase_date` and `Appliance.warranty_end_date`.
- [X] T012 [US2] Implement date parsing, purchase/warranty ordering validation, and derived active/expired/unknown status in `src/lib/appliances/warranty.ts`; display and edit those values in `src/app/inventory/[applianceId]/page.tsx`, `src/app/inventory/new/page.tsx`, and `src/app/inventory/[applianceId]/edit/page.tsx`.

**Checkpoint**: Warranty status remains active through the saved end date, becomes expired afterward, and is unknown when no end date exists.

---

## Phase 5: User Story 3 - Keep the Inventory Private (Priority: P1)

**Goal**: Prevent access to appliance records without the configured owner's identity.

**Independent Test**: Verify inventory reads and mutations are denied when the local owner context is missing and available when it is configured.

### Tests for User Story 3

- [X] T013 [US3] Add tests for missing owner context and denied page/action access in `tests/integration/owner-access.test.ts`.

### Implementation for User Story 3

- [X] T014 [US3] Enforce `getCurrentOwner` checks in every inventory page and server action in `src/app/inventory/` and `src/app/actions/appliances.ts`; ensure database operations cannot accept an owner ID supplied only by the browser.

**Checkpoint**: Every inventory route and mutation requires the configured owner context; local-owner mode cannot run in production.

---

## Phase 6: User Story 4 - Find an Appliance (Priority: P2)

**Goal**: Search and filter current records by identifying details, category, room, and warranty status.

**Independent Test**: Seed records with distinct details and verify text search and combined filters return only matching current appliances.

### Tests for User Story 4

- [X] T015 [US4] Add repository and browser tests for case-insensitive search, category/location/warranty filter combinations, empty results, and disposed-record exclusion in `tests/integration/appliance-search.test.ts` and `tests/e2e/appliance-search.spec.ts`.

### Implementation for User Story 4

- [X] T016 [US4] Implement owner-scoped search and combined category, location, and warranty filters in `src/lib/appliances/repository.ts` and `src/lib/appliances/search.ts`.
- [X] T017 [US4] Add search input, filter controls, query-state preservation, and no-results feedback to `src/app/inventory/page.tsx` and `src/components/inventory-filters.tsx`.

**Checkpoint**: Search and filters return only matching current appliances and preserve the selected query and filters.

---

## Phase 7: Polish & Local Validation

**Purpose**: Make local startup reliable and verify the feature against its acceptance scenarios.

- [X] T018 [P] Add user-readable validation, not-found, and database failure states to the appliance forms and detail/list views in `src/app/inventory/` and `src/components/`.
- [X] T019 Document local setup, `.env` values, localhost-only startup, migration, and manual scenarios in `specs/001-inventory-tracking/quickstart.md`; explicitly warn that local owner context is not production authentication.
- [X] T020 Run database migrations, unit and integration tests, Playwright flows, and a production build; record results and fix failures in the relevant source or test files.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; initialize project configuration.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **User Stories (Phases 3-6)**: Depend on the foundational phase. Implement in priority order for the initial delivery.
- **Polish (Phase 7)**: Depends on the desired user stories being complete.

### User Story Dependencies

- **US1 (P1)**: Depends on the database and owner context; establishes appliance record workflows.
- **US2 (P1)**: Depends on the US1 appliance record and forms.
- **US3 (P1)**: Depends on the owner context; verifies and hardens owner checks across US1/US2 routes.
- **US4 (P2)**: Depends on the appliance fields and warranty status from US1/US2.

### Parallel Opportunities

- **Setup**: T002 can run independently of T001.
- **Foundational**: T004 and T005 can run in parallel after T001; T003 is required before database-backed story work.
- **Within stories**: Test-writing tasks precede their implementation tasks. Database/model work precedes dependent repository/UI work.
- **Across stories**: US2/US3/US4 share appliance routes and schema, so implement sequentially in this single-project MVP rather than editing overlapping files concurrently.

## Parallel Example: Foundation

```text
Task: T004 Implement the local-only owner context in src/lib/auth/owner.ts
Task: T005 Create the shared app shell in src/app/layout.tsx and src/components/app-shell.tsx
```

## Implementation Strategy

### MVP First

1. Complete Setup and Foundational phases.
2. Complete US1 and US3 so appliance records can be maintained privately.
3. Validate local startup, persistence, and denied access without the owner context.
4. Add US2 warranty details and US4 search/filtering as subsequent increments.

### Local Test Deployment

Run the app only on `127.0.0.1`, use the explicitly configured local owner context, and store the SQLite database on persistent local storage. Do not expose this development identity mode to a network or use it for production deployment.
