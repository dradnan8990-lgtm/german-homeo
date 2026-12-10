'use client';

import { useState } from 'react';
import { TextField, TextAreaField, SelectField, RadioCards } from '@/components/ds/Field';
import { PhoneField } from '@/components/ds/PhoneField';
import { FormStatusMessage, Spinner } from '@/components/ds/FormStatus';
import { Button } from '@/components/ds/Button';
import { DEFAULT_COUNTRY, type Country } from '@/lib/intl';

/** Static examples of every form component and state. Nothing here is sent anywhere. */
export default function DesignSystemForms() {
  const [country, setCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<'a' | 'b'>('a');
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5 rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
        <TextField id="ds-name" label="Your name" required placeholder="For example: Asha Verma" hint="Hint text sits under the field." />
        <TextField id="ds-name-err" label="Field with an error" required defaultValue="" error="Please type your name." />
        <PhoneField id="ds-phone" label="Mobile number" countryLabel="Country code" country={country} onCountryChange={setCountry} value={phone} onChange={setPhone} required hint="The example number changes with the country." />
        <SelectField id="ds-select" label="Select"><option>Hair fall</option><option>Piles</option></SelectField>
        <TextAreaField id="ds-area" label="Text area" hint="Optional." rows={3} />
        <RadioCards name="ds-radio" legend="Radio cards" value={type} onChange={setType} options={[{ value: 'a', label: 'Clinic visit', description: 'Meet the doctor.' }, { value: 'b', label: 'Online', description: 'Not offered in your country yet.', disabled: true }]} />
      </div>
      <div className="space-y-4">
        <Button block size="lg" disabled><Spinner /> Sending…</Button>
        <FormStatusMessage state="success" title="Thank you. Your request was sent." body="The clinic team will call you back." />
        <FormStatusMessage state="error" title="Sorry, your request did not send." body="Please check your internet and try again." />
        <FormStatusMessage state="unavailable" title="Online requests are not switched on yet." body="We are setting up this form. Your details were not sent." />
      </div>
    </div>
  );
}
