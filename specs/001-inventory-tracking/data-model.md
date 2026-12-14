# Data Model: Personal Home Appliance Inventory

## Owner

Represents the individual whose private appliance records are stored.

| Field | Meaning | Rules |
|---|---|---|
| `id` | Stable application owner identifier | Required, unique |
| `identity_subject` | Identifier from the trusted deployment identity | Required; unique |
| `created_at` | Owner profile creation timestamp | Required |

The deployment provisions exactly one owner. The application does not manage
registration, credentials, or shared access. Every appliance query and mutation
is scoped to the authenticated owner.

## Appliance

Represents one household appliance in the owner's inventory.

| Field | Meaning | Rules |
|---|---|---|
| `id` | Stable appliance identifier | Required, unique |
| `owner_id` | Owner of the record | Required; references Owner |
| `name` | Appliance display name | Required; non-empty after trimming |
| `category` | Appliance type, such as refrigerator or washer | Required; non-empty |
| `location` | Room or location label | Required; non-empty |
| `brand` | Manufacturer or brand | Optional |
| `model` | Model identifier | Optional |
| `serial_number` | Appliance serial number | Optional |
| `purchase_date` | Date purchased | Optional; valid calendar date |
| `warranty_end_date` | Last date covered by the warranty | Optional; valid date, not earlier than purchase date |
| `notes` | Owner's additional identifying notes | Optional |
| `status` | Current or disposed | Required; defaults to current |
| `created_at` | Record creation timestamp | Required |
| `updated_at` | Last record update timestamp | Required |

Relationships: An Owner has zero or more Appliance records. An Appliance belongs
to exactly one Owner. Disposed records remain stored and can be viewed separately.

## Derived Warranty Status

Warranty status is not stored separately. Derive it from `warranty_end_date` and
the owner's current calendar date:

- **Unknown** when `warranty_end_date` is absent.
- **Active** when today's date is on or before `warranty_end_date`.
- **Expired** when today's date is after `warranty_end_date`.

The warranty end date remains active through that date. Purchase and warranty
dates are date-only values; date validation rejects a warranty end date before
the purchase date when both are present.

## Consistency and Privacy Rules

- Validate required text after trimming and reject invalid calendar dates.
- Scope every read, search, filter, update, and status change by the authenticated
  `owner_id`; never trust an owner identifier supplied only by the browser.
- Do not allow one owner's records to be returned or modified by another owner.
- Keep disposed records in the database, but exclude them from the default
  current-inventory list and current appliance filters.
- Apply schema migrations in a way that preserves existing owner and appliance
  records.
