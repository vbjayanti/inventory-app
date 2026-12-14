# Quickstart: Personal Home Appliance Inventory

This guide describes end-to-end validation once implementation tasks have created
the application and its package scripts.

## Prerequisites

- Node.js 26 LTS and npm
- A persistent local storage location for the SQLite database
- A local development owner identifier; this is for localhost testing only

## Start the Application

1. Install dependencies:

   ```sh
   npm install
   ```

2. Apply database migrations:

   ```sh
   npx prisma migrate dev
   ```

3. Create `.env` with a local-only owner identifier and a private
   database path, for example:

   ```text
   LOCAL_OWNER_ID=local-owner
   DATABASE_URL=file:./dev.db
   ```

   Do not commit `.env`, credentials, or personal inventory data. The
   development owner context is not authentication and must not be used in
   production.

4. Start the development server:

   ```sh
   npm run dev -- --hostname 127.0.0.1
   ```

5. Open the localhost URL printed by the development server. The configured
   local owner context identifies the personal inventory for this test session.

## Validate the Main User Journeys

1. Create a refrigerator record with a category and kitchen location; add its
   brand, model, serial number, purchase date, and warranty end date.
2. Open the record and confirm the saved details and warranty status.
3. Search by model or serial number and confirm the appliance is found.
4. Filter by category, room, and warranty status; confirm only matching current
   appliances are shown.
5. Save an appliance with no warranty end date and confirm its status is
   unknown. Save one with a past date and confirm it is expired.
6. Attempt to save a warranty end date earlier than its purchase date; confirm
   the record is not saved and a clear validation message is shown.
7. Mark an appliance disposed; confirm it leaves the current inventory but
   remains viewable in disposed records.
8. Retry an inventory view and a record change without the configured owner
   identity; confirm access is denied and no personal data is exposed.

## Automated Validation

Run unit and database tests:

```sh
npm test
```

Run browser acceptance tests:

```sh
npm run test:e2e
```

The tests must cover warranty-date boundaries, owner-scoped reads and updates,
filter combinations, and preservation of disposed records.
