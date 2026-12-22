import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { TREK, trekPrice } from '../../data/trek';

const SHOW_DELAY_MS = 1200;
// Once closed, the popup stays closed until the visitor opens the site in a new tab or window.
const DISMISSED_KEY = 'gulabi-kantha-popup-dismissed';

const wasDismissed = () => {
  try { return sessionStorage.getItem(DISMISSED_KEY) === '1'; } catch { return false; }
};
const rememberDismissed = () => {
  try { sessionStorage.setItem(DISMISSED_KEY, '1'); } catch { /* storage blocked: popup shows again next time */ }
};

export default function TrekPopup() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const price = trekPrice();

  const close = useCallback(() => {
    rememberDismissed();
    setOpen(false);
  }, []);

  useEffect(() => {
    // A visitor following a link such as /#rooms wants that section, not a popup.
    if (wasDismissed() || window.location.hash) return;
    const timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!dialogRef.current?.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] overflow-y-auto"
          style={{ backgroundColor: 'rgba(10,16,23,0.85)' }}
        >
          <div className="min-h-full flex items-center justify-center p-4" onClick={close}>
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="trek-popup-title"
              aria-describedby="trek-popup-text"
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-md md:max-w-3xl rounded-2xl overflow-hidden border shadow-2xl md:grid md:grid-cols-2"
              style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
            >
              <div className="relative h-44 sm:h-52 md:h-auto">
                <img src={TREK.photo.small} alt={TREK.photo.alt} width={800} height={600} className="absolute inset-0 w-full h-full object-cover" />
                <p className="absolute bottom-0 left-0 px-3 py-1.5 text-xs bg-[rgba(10,16,23,0.75)]" style={{ color: '#f5ede0' }}>Photo: {TREK.photoPlace}</p>
              </div>

              <div className="p-6 sm:p-8 md:py-10">
                <span className="text-xs tracking-[0.2em] font-bold uppercase block mb-3" style={{ color: '#c9a86c' }}>
                  New winter trek
                </span>
                <h2 id="trek-popup-title" className="text-3xl md:text-4xl font-serif mb-3" style={{ color: '#f5ede0' }}>
                  {TREK.name}
                </h2>
                <p id="trek-popup-text" className="leading-relaxed mb-4" style={{ color: '#d9c9b4' }}>
                  Walk through snowy forest to a quiet summit above the Yamuna valley, with Himalayan peaks on the horizon.
                </p>
                <p className="text-sm mb-6 pb-6 border-b" style={{ color: '#f5ede0', borderColor: '#243448' }}>
                  {TREK.duration} · {TREK.altitude}{price && ` · ${price} per person`}
                </p>
                <Link
                  to={TREK.path}
                  onClick={rememberDismissed}
                  className="block w-full text-center py-4 text-sm uppercase tracking-widest font-bold transition-colors duration-300 bg-[#c9a86c] hover:bg-[#e0c48a] text-[#0a1017]"
                >
                  Explore Trek
                </Link>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close trek popup"
                className="absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center transition-colors bg-[rgba(10,16,23,0.85)] hover:bg-[#0a1017] text-[#f5ede0]"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
