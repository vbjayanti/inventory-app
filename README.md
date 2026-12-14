# Personal Home Appliance Inventory

> **Local deployment disclaimer:** This code is provided only for local development
> and testing. It is not intended for public internet deployment or production use.
> The local owner mode is not authentication, and it must remain restricted to
> `127.0.0.1`.

## Local setup

Requires Node.js 26 LTS and npm.

1. Copy `.env.example` to `.env`.
2. Install dependencies:

   ```sh
   npm install
   ```

3. Apply the local SQLite migration:

   ```sh
   npm run db:migrate
   ```

4. Start locally:

   ```sh
   npm run dev
   ```

5. Open `http://127.0.0.1:3000/inventory`.

## Validation

```sh
npm test
npm run test:e2e
npm run build
```
