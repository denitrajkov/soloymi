"use client";

import { CDL_EXPERIENCE } from "@/lib/forms";
import { Checkbox, FileField, SelectField, SmartForm, TextField } from "./FormKit";

export default function DriverApplicationForm() {
  return (
    <SmartForm
      type="driver"
      submitLabel="Submit Application"
      successTitle="Application received"
      successText="Thanks for your interest in hauling with SOLOYMI INC as an owner operator. A member of our recruiting team will review your information and contact you."
    >
      <TextField name="firstName" label="First name" autoComplete="given-name" />
      <TextField name="lastName" label="Last name" autoComplete="family-name" />
      <TextField name="phone" label="Phone" type="tel" autoComplete="tel" placeholder="(555) 555-0123" />
      <TextField name="email" label="Email" type="email" autoComplete="email" />
      <SelectField name="cdlYears" label="Driving experience" options={CDL_EXPERIENCE} full />
      <FileField
        name="cdlFile"
        label="CDL (photo or PDF)"
        hint="A clear photo of the front of your CDL works. PDF, JPG, PNG or HEIC, up to 4 MB."
        full
      />
      <Checkbox name="consent">
        I agree that SOLOYMI INC may contact me by phone, text, or email about driving opportunities. This is a
        pre-application; a full DOT-compliant application will be required.
      </Checkbox>
    </SmartForm>
  );
}
