import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, AlertCircle, CheckCircle2, Users } from 'lucide-react';

export const inputClass = 'w-full px-4 py-3 rounded-md text-sm transition-colors outline-none focus:ring-2';
export const inputStyle = {
  backgroundColor: '#0f1923',
  border: '1px solid #243448',
  color: '#f5ede0',
};
export const inputFocusStyle = { boxShadow: '0 0 0 2px rgba(201,168,108,0.35)', borderColor: '#c9a86c' };

export function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold uppercase tracking-widest block" style={{ color: '#d9c9b4' }}>
        {label}
      </label>
      {children}
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}

// Room capacity, used to validate guest count against room type
const ROOM_CAPACITY: Record<string, number> = {
  single: 1,
  double: 2,
  triple: 3,
  quad: 4,
};

const todayStr = () => new Date().toISOString().split('T')[0];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', roomType: 'single',
    location: 'yamunotri', checkIn: '', checkOut: '', guests: '1',
    message: '', agreeTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => {
      const next = { ...prev, [name]: type === 'checkbox' ? checked : value };

      // If check-in changes and check-out is now before/equal to it, clear check-out
      if (name === 'checkIn' && next.checkOut && next.checkOut <= value) {
        next.checkOut = '';
      }

      // If room type changes, clamp guest count to new capacity
      if (name === 'roomType') {
        const cap = ROOM_CAPACITY[value] ?? 1;
        if (Number(next.guests) > cap) next.guests = String(cap);
      }

      return next;
    });

    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    const today = todayStr();

    if (!formData.name.trim()) e.name = 'Name is required';

    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) e.email = 'Invalid email format';

    if (!formData.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[+]?[\d\s-]{7,15}$/.test(formData.phone.trim())) e.phone = 'Invalid phone number';

    if (!formData.checkIn) e.checkIn = 'Check-in date is required';
    else if (formData.checkIn < today) e.checkIn = 'Check-in cannot be in the past';

    if (!formData.checkOut) e.checkOut = 'Check-out date is required';
    else if (formData.checkOut < today) e.checkOut = 'Check-out cannot be in the past';

    if (formData.checkIn && formData.checkOut && formData.checkOut <= formData.checkIn) {
      e.checkOut = 'Check-out must be after check-in';
    }

    const guestNum = Number(formData.guests);
    const capacity = ROOM_CAPACITY[formData.roomType] ?? 1;
    if (!formData.guests || guestNum < 1) e.guests = 'At least 1 guest is required';
    else if (guestNum > capacity) e.guests = `Max ${capacity} guest${capacity > 1 ? 's' : ''} for this room type`;

    if (!formData.agreeTerms) e.agreeTerms = 'You must agree to the terms to proceed';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Replace with your deployed Apps Script Web App URL (ends in /exec)
  const SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbzidZYJY_LmyZp2ZEKpBHUWsj4SvB1Lb9-fqKIV8BcPks79PgIUjRpafFNXDH6Lx4dAVw/exec';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');

    try {
      // text/plain avoids a CORS preflight, which Apps Script web apps don't handle.
      // e.postData.contents on the script side still receives the raw JSON body fine.
      await fetch(SHEET_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      // no-cors requests rarely throw, but fail gracefully if the network is down
      console.error('Booking submission failed:', err);
    }

    setStatus('success');
    setFormData({
      name: '', email: '', phone: '', roomType: 'single',
      location: 'yamunotri', checkIn: '', checkOut: '', guests: '1',
      message: '', agreeTerms: false,
    });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const getFieldStyle = (name: string) =>
    focusedField === name
      ? { ...inputStyle, ...inputFocusStyle, borderColor: errors[name] ? '#f87171' : '#c9a86c' }
      : { ...inputStyle, borderColor: errors[name] ? '#f87171' : '#243448' };

  // Nights calculation for a small helpful summary
  const nights = (() => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const inD = new Date(formData.checkIn);
    const outD = new Date(formData.checkOut);
    const diff = (outD.getTime() - inD.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  })();

  return (
    <section id="booking" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#0a1017' }}>
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3"
        style={{ backgroundColor: 'rgba(201,168,108,0.04)' }} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <CalendarDays className="w-12 h-12 mx-auto mb-6" style={{ color: '#c9a86c' }} />
          <h2 className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>Reserve Your Room</h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>Available at all three Char Dham locations</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl shadow-2xl p-6 md:p-10 border"
          style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
        >
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: 'rgba(201,168,108,0.1)' }}>
                <CheckCircle2 className="w-10 h-10" style={{ color: '#c9a86c' }} />
              </div>
              <h3 className="text-3xl font-serif mb-4" style={{ color: '#f5ede0' }}>Booking Request Sent</h3>
              <p className="max-w-md" style={{ color: '#d9c9b4' }}>
                Thank you for choosing Shyama Place. We have received your request and will contact you shortly to confirm your reservation.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-8 text-sm font-medium tracking-wide uppercase transition-colors"
                style={{ color: '#c9a86c' }}
              >
                Make another booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Full Name" error={errors.name}>
                  <input
                    type="text" name="name" value={formData.name} onChange={handleChange}
                    placeholder="John Doe" className={inputClass}
                    style={getFieldStyle('name')}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                  />
                </Field>
                <Field label="Email Address" error={errors.email}>
                  <input
                    type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="john@example.com" className={inputClass}
                    style={getFieldStyle('email')}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                </Field>
                <Field label="Phone Number" error={errors.phone}>
                  <input
                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                    placeholder="+91 00000 00000" className={inputClass}
                    style={getFieldStyle('phone')}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                  />
                </Field>
                <Field label="Number of Guests" error={errors.guests}>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#d9c9b4' }} />
                    <input
                      type="number" name="guests" min={1} max={ROOM_CAPACITY[formData.roomType]}
                      value={formData.guests} onChange={handleChange}
                      className={inputClass} style={{ ...getFieldStyle('guests'), paddingLeft: '2.25rem' }}
                      onFocus={() => setFocusedField('guests')}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                </Field>
                <Field label="Room Type">
                  <select
                    name="roomType" value={formData.roomType} onChange={handleChange}
                    className={inputClass} style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={() => setFocusedField('roomType')}
                    onBlur={() => setFocusedField(null)}
                  >
                    <option value="single">Single Room (₹799/night) — up to 1 guest</option>
                    <option value="double">Double Room (₹999/night) — up to 2 guests</option>
                    <option value="triple">Triple Room (₹1,199/night) — up to 3 guests</option>
                    <option value="quad">Quad Room (₹1,399/night) — up to 4 guests</option>
                  </select>
                </Field>
                <Field label="Location" error={errors.location}>
                  <select
                    name="location" value={formData.location} onChange={handleChange}
                    className={inputClass} style={{ ...inputStyle, cursor: 'pointer' }}
                    onFocus={() => setFocusedField('location')}
                    onBlur={() => setFocusedField(null)}
                  >
                    <option value="yamunotri">Yamunotri</option>
                    <option value="gangotri">Gangotri</option>
                    <option value="kedarnath">Kedarnath</option>
                  </select>
                </Field>
                <Field label="Check-in Date" error={errors.checkIn}>
                  <input
                    type="date" name="checkIn" value={formData.checkIn} onChange={handleChange}
                    min={todayStr()} className={inputClass}
                    style={getFieldStyle('checkIn')}
                    onFocus={() => setFocusedField('checkIn')}
                    onBlur={() => setFocusedField(null)}
                  />
                </Field>
                <Field label="Check-out Date" error={errors.checkOut}>
                  <input
                    type="date" name="checkOut" value={formData.checkOut} onChange={handleChange}
                    min={
                      formData.checkIn
                        ? new Date(new Date(formData.checkIn).getTime() + 86400000).toISOString().split('T')[0]
                        : todayStr()
                    }
                    disabled={!formData.checkIn}
                    className={inputClass}
                    style={getFieldStyle('checkOut')}
                    onFocus={() => setFocusedField('checkOut')}
                    onBlur={() => setFocusedField(null)}
                  />
                </Field>
              </div>

              {nights > 0 && (
                <p className="text-sm" style={{ color: '#c9a86c' }}>
                  {nights} night{nights > 1 ? 's' : ''} selected
                </p>
              )}

              <Field label="Special Requests (Optional)">
                <textarea
                  name="message" rows={4} value={formData.message} onChange={handleChange}
                  placeholder="Any dietary requirements or accessibility needs?"
                  className={`${inputClass} resize-none`}
                  style={{ ...inputStyle, borderColor: focusedField === 'message' ? '#c9a86c' : '#243448' }}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                />
              </Field>

              <div className="space-y-2">
                <label className="flex items-start gap-3 text-sm cursor-pointer" style={{ color: '#d9c9b4' }}>
                  <input
                    type="checkbox" name="agreeTerms" checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded"
                    style={{ accentColor: '#c9a86c' }}
                  />
                  <span>I confirm the details above are correct and agree to the cancellation &amp; booking policy.</span>
                </label>
                {errors.agreeTerms && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.agreeTerms}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 font-bold uppercase tracking-widest mt-4 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#c9a86c', color: '#0a1017' }}
                onMouseEnter={e => { if (status === 'idle') (e.currentTarget as HTMLElement).style.backgroundColor = '#e0c48a'; }}
                onMouseLeave={e => { if (status === 'idle') (e.currentTarget as HTMLElement).style.backgroundColor = '#c9a86c'; }}
                onMouseDown={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#a8843e'}
                onMouseUp={e => (e.currentTarget as HTMLElement).style.backgroundColor = '#c9a86c'}
              >
                {status === 'submitting' ? 'Processing...' : 'Book Now'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
