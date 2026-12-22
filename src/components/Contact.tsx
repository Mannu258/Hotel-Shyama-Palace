import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const inputStyle = {
  backgroundColor: '#0a1017',
  border: '1px solid #243448',
  color: '#f5ede0',
};

// Same Apps Script web app used by the booking form
export const SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyCIHoaRUoI0901zRmjwGGcMW6mgR2ZNbJefqO9JwQnddP4kPzqcDHzrNruEL4aLd7dPw/exec';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await fetch(SHEET_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ ...formData, formType: 'contact' }),
      });
    } catch (err) {
      console.error('Contact message failed:', err);
    }

    setStatus('sent');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  const fieldStyle = (name: string) => ({
    ...inputStyle,
    borderColor: focused === name ? '#c9a86c' : '#243448',
    boxShadow: focused === name ? '0 0 0 2px rgba(201,168,108,0.25)' : 'none',
    outline: 'none',
  });

  return (
    <section id="contact" className="py-24" style={{ backgroundColor: '#0f1923' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm tracking-[0.2em] font-bold uppercase mb-4 block" style={{ color: '#c9a86c' }}>
              Reach Out
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8" style={{ color: '#f5ede0' }}>
              Get In Touch
            </h2>
            <p className="text-lg mb-12 max-w-md" style={{ color: '#d9c9b4' }}>
              Whether you're planning your pilgrimage or need assistance with an existing reservation, we're here to help.
            </p>

            <div className="space-y-4">
              <a
                href="tel:+919310178832"
                className="flex items-start gap-6 group p-4 rounded-xl transition-colors -ml-4"
                style={{ color: 'inherit' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(201,168,108,0.07)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <div
                  className="p-4 rounded-full transition-colors flex-shrink-0"
                  style={{ backgroundColor: '#c9a86c' }}
                >
                  <Phone className="w-6 h-6" style={{ color: '#0a1017' }} />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#d9c9b4' }}>Direct Line</p>
                  <p className="text-2xl md:text-3xl font-serif" style={{ color: '#f5ede0' }}>+91 93101 78832</p>
                </div>
              </a>

              <a
                href="mailto:shyamaplace@gmail.com"
                className="flex items-start gap-6 group p-4 rounded-xl transition-colors -ml-4"
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'rgba(201,168,108,0.07)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                <div
                  className="p-4 rounded-full transition-colors flex-shrink-0"
                  style={{ backgroundColor: 'rgba(201,168,108,0.12)' }}
                >
                  <Mail className="w-6 h-6" style={{ color: '#c9a86c' }} />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#d9c9b4' }}>Email Us</p>
                  <p className="text-lg" style={{ color: '#f5ede0' }}>shyamaplace@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-6 p-4 rounded-xl -ml-4">
                <div
                  className="p-4 rounded-full flex-shrink-0"
                  style={{ backgroundColor: 'rgba(201,168,108,0.12)' }}
                >
                  <MapPin className="w-6 h-6" style={{ color: '#c9a86c' }} />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider mb-1" style={{ color: '#d9c9b4' }}>Location</p>
                  <p className="text-lg max-w-[250px] leading-relaxed" style={{ color: '#f5ede0' }}>
                    Near Yamunotri Temple Road, Janki Chatti, Uttarkashi, Uttarakhand
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-2xl p-8 md:p-12 border"
            style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
          >
            <h3 className="text-2xl font-serif mb-8" style={{ color: '#f5ede0' }}>Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest block" style={{ color: '#d9c9b4' }}>
                  Your Name
                </label>
                <input
                  type="text" required value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-md text-sm transition-all"
                  style={fieldStyle('name')}
                  onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest block" style={{ color: '#d9c9b4' }}>
                  Email Address
                </label>
                <input
                  type="email" required value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-md text-sm transition-all"
                  style={fieldStyle('email')}
                  onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest block" style={{ color: '#d9c9b4' }}>
                  Phone Number
                </label>
                <input
                  type="tel" required value={formData.phone}
                  placeholder="+91 00000 00000"
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-md text-sm transition-all"
                  style={fieldStyle('phone')}
                  onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest block" style={{ color: '#d9c9b4' }}>
                  Message
                </label>
                <textarea
                  required rows={5} value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-md text-sm transition-all resize-none"
                  style={fieldStyle('message')}
                  onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                />
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full flex items-center justify-center gap-2 py-4 font-medium uppercase tracking-widest transition-all duration-300 disabled:opacity-60"
                style={{ backgroundColor: '#c9a86c', color: '#0a1017' }}
                onMouseEnter={e => { if (status === 'idle') (e.currentTarget as HTMLElement).style.backgroundColor = '#e0c48a'; }}
                onMouseLeave={e => { if (status === 'idle') (e.currentTarget as HTMLElement).style.backgroundColor = '#c9a86c'; }}
              >
                {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent!' : (<>Send Message <Send className="w-4 h-4" /></>)}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}