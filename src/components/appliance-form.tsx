"use client";

import { useActionState } from "react";
import {
  createApplianceAction,
  updateApplianceAction,
} from "@/app/actions/appliances";

type ApplianceFormValues = {
  name?: string;
  category?: string;
  location?: string;
  brand?: string | null;
  model?: string | null;
  serial_number?: string | null;
  purchase_date?: string | null;
  warranty_end_date?: string | null;
  notes?: string | null;
};

type ApplianceFormProps = {
  applianceId?: string;
  initialValues?: ApplianceFormValues;
};

const initialState = { error: undefined };

export function ApplianceForm({
  applianceId,
  initialValues = {},
}: ApplianceFormProps) {
  const action = applianceId ? updateApplianceAction : createApplianceAction;
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="form-card">
      {applianceId ? <input type="hidden" name="id" value={applianceId} /> : null}
      {state.error ? (
        <p className="error" role="alert">
          {state.error}
        </p>
      ) : null}
      <div className="form-grid">
        <label className="field">
          Name
          <input name="name" required defaultValue={initialValues.name ?? ""} />
        </label>
        <label className="field">
          Category
          <input
            name="category"
            required
            defaultValue={initialValues.category ?? ""}
          />
        </label>
        <label className="field">
          Room or location
          <input
            name="location"
            required
            defaultValue={initialValues.location ?? ""}
          />
        </label>
        <label className="field">
          Brand
          <input name="brand" defaultValue={initialValues.brand ?? ""} />
        </label>
        <label className="field">
          Model
          <input name="model" defaultValue={initialValues.model ?? ""} />
        </label>
        <label className="field">
          Serial number
          <input
            name="serial_number"
            defaultValue={initialValues.serial_number ?? ""}
          />
        </label>
        <label className="field">
          Purchase date
          <input
            name="purchase_date"
            type="date"
            defaultValue={initialValues.purchase_date ?? ""}
          />
        </label>
        <label className="field">
          Warranty end date
          <input
            name="warranty_end_date"
            type="date"
            defaultValue={initialValues.warranty_end_date ?? ""}
          />
        </label>
        <label className="field">
          Notes
          <textarea name="notes" defaultValue={initialValues.notes ?? ""} />
        </label>
      </div>
      <button disabled={isPending} type="submit">
        {isPending ? "Saving…" : applianceId ? "Save changes" : "Add appliance"}
      </button>
    </form>
  );
}
