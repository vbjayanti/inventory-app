# Research: Personal Home Appliance Inventory

## Decisions

### Single TypeScript web application

- **Decision**: Use Next.js App Router with TypeScript and React, hosted on a
  Node.js 26 LTS runtime.
- **Rationale**: The repository has no existing application stack. A single
  full-stack web application keeps this personal inventory deployable as one
  project and supports server-rendered views with server-side mutations. Node.js
  lists version 26 as LTS as of the plan date.
- **Alternatives considered**: A separate frontend and API would add a deployment
  and integration boundary without a public API requirement. Other web frameworks
  are viable, but no repository convention favors them.
- **References**:
  - [Next.js App Router](https://nextjs.org/docs/app)
  - [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

### SQLite for one private owner's records

- **Decision**: Use a local SQLite database managed through Prisma ORM. Keep its
  file on persistent private storage and apply schema changes through migrations.
- **Rationale**: This feature has one owner, one inventory, and modest planned
  scale. SQLite avoids administering a separate database service and is suited
  to local application data. Prisma supports SQLite while retaining a typed data
  access layer.
- **Alternatives considered**: PostgreSQL provides stronger multi-user and
  centralized-service capabilities, but the spec excludes shared use and does
  not need those capabilities. An in-memory or browser-only store would not
  reliably preserve records between sessions.
- **Deployment constraint**: The SQLite file must live on persistent storage;
  ephemeral serverless filesystems are not suitable. Backups and access
  permissions must protect the private appliance data.
- **References**:
  - [SQLite appropriate uses](https://www.sqlite.org/whentouse.html)
  - [Prisma SQLite connector](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/sqlite)

### Server-side owner checks

- **Decision**: Use server-side form mutations. Validate every input and check
  the authenticated owner inside every server mutation and every inventory
  query. In local development, use an explicitly configured development owner
  context with the server bound to localhost. In production, require a
  deployment-provided authenticated identity and fail closed if absent.
- **Rationale**: Serial numbers, locations, and purchase details are personal
  information. Hiding controls in the user interface is insufficient; every
  data access must be scoped to the owner.
- **Assumptions and follow-up**: The deployment supplies owner authentication.
  Account registration and identity-provider selection are outside this
  feature, but an authenticated owner is a prerequisite for production. The
  local development identity is not authentication and must never be enabled
  in production.
- **Reference**:
  - [Next.js Mutating Data and authorization warning](https://nextjs.org/docs/app/getting-started/mutating-data)

### Layered automated testing

- **Decision**: Use Vitest for domain and database tests and Playwright for
  browser acceptance tests.
- **Rationale**: Unit tests cover warranty/date and filtering rules; database
  tests cover persistence and owner scoping; browser tests prove the main
  owner-facing journeys.
- **Alternatives considered**: Browser-only tests would be slower and less
  precise for date and access-control edge cases. Unit-only tests would not
  verify complete user flows.
- **Reference**:
  - [Playwright Test introduction](https://playwright.dev/docs/intro)

## Resolved Technical Unknowns

- The repository is greenfield; no language or framework constraints were found.
- SQLite is selected for single-owner persistence at the 1,000-record planning
  scale.
- Owner authentication is a deployment dependency, with all application reads
  and writes scoped to the authenticated owner.
- Warranty status uses the owner's current calendar date; an appliance remains
  covered through its saved warranty end date.
