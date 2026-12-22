import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Field, inputClass, inputStyle, inputFocusStyle } from '../BookingForm';
import { SHEET_WEB_APP_URL } from '../Contact';
import { TREK } from '../../data/trek';

const EMPTY = { name: '', email: '', phone: '', startDate: '', trekkers: '1', message: '' };
type FormData = typeof EMPTY;
type FieldName = keyof FormData;

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function validate(data: FormData) {
  const e: Partial<Record<FieldName, string>> = {};
  if (!data.name.trim()) e.name = 'Name is required';
  if (!data.email.trim()) e.email = 'Email is required';
  else if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) e.email = 'Invalid email format';
  if (!data.phone.trim()) e.phone = 'Phone number is required';
  else if (!/^[+]?[\d\s-]{7,15}$/.test(data.phone.trim())) e.phone = 'Invalid phone number';
  if (!data.startDate) e.startDate = 'Choose a start date';
  else if (data.startDate < todayStr()) e.startDate = 'Start date cannot be in the past';
  const count = Number(data.trekkers);
  if (!Number.isInteger(count) || count < 1) e.trekkers = 'At least 1 trekker is required';
  return e;
}

export default function TrekBookingForm() {
  const [data, setData] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'failed'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(data);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      return;
    }

    setStatus('submitting');
    try {
      // Sent as a contact message, so the existing Google Sheet script needs no changes.
      await fetch(SHEET_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          message: [
            `TREK BOOKING REQUEST: ${TREK.name}`,
            `Start date: ${data.startDate}`,
            `Trekkers: ${data.trekkers}`,
            `Notes: ${data.message.trim() || 'None'}`,
          ].join('\n'),
          formType: 'contact',
        }),
      });
      setStatus('success');
      setData(EMPTY);
    } catch (err) {
      console.error('Trek request failed:', err);
      setStatus('failed');
    }
  };

  const control = (name: FieldName) => ({
    name,
    value: data[name],
    className: inputClass,
    'aria-invalid': Boolean(errors[name]),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = e.target;
      setData(prev => ({ ...prev, [name]: value }));
      if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
    },
    onFocus: () => setFocused(name),
    onBlur: () => setFocused(null),
    style: {
      ...inputStyle,
      ...(focused === name ? inputFocusStyle : {}),
      borderColor: errors[name] ? '#f87171' : focused === name ? '#c9a86c' : '#243448',
      colorScheme: 'dark' as const,
    },
  });

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center py-12 text-center" role="status">
        <CheckCircle2 className="w-14 h-14 mb-6" style={{ color: '#c9a86c' }} />
        <h3 className="text-3xl font-serif mb-4" style={{ color: '#f5ede0' }}>Trek Request Sent</h3>
        <p className="max-w-md" style={{ color: '#d9c9b4' }}>
          Thank you. We will contact you to confirm your dates, the price and what it includes.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-8 text-sm font-medium tracking-wide uppercase" style={{ color: '#c9a86c' }}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Full Name" error={errors.name}>
          <input type="text" autoComplete="name" aria-label="Full name" {...control('name')} />
        </Field>
        <Field label="Email Address" error={errors.email}>
          <input type="email" autoComplete="email" aria-label="Email address" {...control('email')} />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input type="tel" autoComplete="tel" aria-label="Phone number" placeholder="+91 00000 00000" {...control('phone')} />
        </Field>
        <Field label="Number of Trekkers" error={errors.trekkers}>
          <input type="number" min={1} aria-label="Number of trekkers" {...control('trekkers')} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Preferred Start Date (from Dehradun)" error={errors.startDate}>
            <input type="date" min={todayStr()} aria-label="Preferred start date" {...control('startDate')} />
          </Field>
        </div>
      </div>
      <Field label="Notes (Optional)">
        <textarea rows={4} aria-label="Notes" placeholder="Trekking experience, transport, extra hotel nights..." {...control('message')} />
      </Field>

      {status === 'failed' && (
        <p role="alert" className="text-red-400 text-sm flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>Your request was not sent. Check your connection and try again, or call <a href="tel:+919310178832" className="underline">+91 93101 78832</a>.</span>
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-4 font-bold uppercase tracking-widest transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed bg-[#c9a86c] hover:bg-[#e0c48a] text-[#0a1017]"
      >
        {status === 'submitting' ? 'Sending...' : 'Request Booking'}
      </button>
      <p className="text-sm text-center" style={{ color: '#d9c9b4' }}>No payment is taken on this website.</p>
    </form>
  );
}
