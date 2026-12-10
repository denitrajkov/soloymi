"use client";

import { FREIGHT_TYPES, US_STATES } from "@/lib/forms";
import { FieldGroup, SelectField, SmartForm, TextArea, TextField } from "./FormKit";

export default function QuoteForm() {
  return (
    <SmartForm
      type="quote"
      submitLabel="Request Quote"
      successTitle="Quote request received"
      successText="Thank you. Our team will review your shipment details and get back to you shortly. For urgent loads, please call us directly."
    >
      <FieldGroup title="Your details">
        <TextField name="company" label="Company" autoComplete="organization" />
        <TextField name="contactName" label="Contact name" autoComplete="name" />
        <TextField name="email" label="Email" type="email" autoComplete="email" />
        <TextField name="phone" label="Phone" type="tel" autoComplete="tel" placeholder="(555) 555-0123" />
      </FieldGroup>

      <FieldGroup title="Shipment">
        <TextField name="pickupCity" label="Pickup city" />
        <SelectField name="pickupState" label="Pickup state" options={US_STATES} />
        <TextField name="deliveryCity" label="Delivery city" />
        <SelectField name="deliveryState" label="Delivery state" options={US_STATES} />
        <SelectField name="freightType" label="Freight type" options={FREIGHT_TYPES} />
        <TextField name="weight" label="Weight (lbs)" inputMode="numeric" placeholder="e.g. 42000" />
        <TextField name="pickupDate" label="Pickup date" type="date" />
        <TextArea
          name="notes"
          label="Notes"
          rows={4}
          placeholder="Commodity, pallet count, appointment times, special requirements…"
        />
      </FieldGroup>
    </SmartForm>
  );
}
