# User Interface Contract: Personal Home Appliance Inventory

This contract describes the user-visible interface for the private, single-owner
web application. No public API or external inventory integration is required.

## Owner Access

- Require an authenticated owner for every inventory view and mutation.
- Scope every request to the authenticated owner's inventory; never accept an
  owner identity from an untrusted form field as authorization.
- The deployment supplies authentication. No account registration or sharing
  flow is part of this feature.

## Current Inventory

**Route**: `/inventory`

- Show current appliances with name, category, room, and warranty status.
- Provide search across name, brand, model, serial number, and room.
- Provide filters for category, room, and warranty status.
- Provide a clear empty state and a way to create an appliance.
- Exclude disposed appliances from the default list.

## Create and Edit an Appliance

**Routes**: `/inventory/new` and `/inventory/{applianceId}/edit`

- Require a name, category, and room or location.
- Allow brand, model, serial number, purchase date, warranty end date, and notes
  to be left blank.
- Explain invalid dates and a warranty end date earlier than the purchase date;
  preserve other valid form entries.
- Save changes to the authenticated owner's record only.

## Appliance Details

**Route**: `/inventory/{applianceId}`

- Show saved identifying details, room, purchase date, warranty end date, notes,
  and derived warranty status.
- Show warranty status as active through the end date, expired after the end
  date, or unknown when no end date is saved.
- Allow the owner to edit the record or mark it disposed.
- Keep disposed appliance details accessible from a separate disposed-records
  view; do not include them in the default current inventory.

## Search and Filters

- Match search text case-insensitively against name, brand, model, serial number,
  and room.
- Apply selected category, room, and warranty-status filters together.
- Show an empty state when no current records match; preserve the active query
  and filter selections.
