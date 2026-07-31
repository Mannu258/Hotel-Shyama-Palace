import { motion, AnimatePresence } from 'framer-motion';

interface Location {
  id: string;
  name: string;
  image: string;
  description: string;
}

interface HeroProps {
  activeLocation: Location;
}

export default function Hero({ activeLocation }: HeroProps) {
  return (
    <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Dynamic background image — cross-fades on location change */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeLocation.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${activeLocation.image})` }}
        />
      </AnimatePresence>

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 z-[1] bg-black/55" />

      {/* Gradient fading into dark-slate page background at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 z-[2] h-56 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, #0f1923 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="block font-medium tracking-[0.25em] uppercase text-sm md:text-base mb-6"
          style={{ color: '#c9a86c' }}
        >
          Welcome to the Himalayas
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif mb-4 leading-tight drop-shadow-2xl"
          style={{ color: '#f5ede0' }}
        >
          Hotel Shyama Palace
        </motion.h1>

        {/* Location name animates when tab changes */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeLocation.id + '-loc'}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
            className="text-base md:text-xl font-light mb-4"
            style={{ color: '#d9c9b4' }}
          >
            {activeLocation.name}, Uttarakhand
          </motion.p>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm md:text-base font-light mb-12 max-w-2xl mx-auto leading-relaxed"
          style={{ color: '#d9c9b4', opacity: 0.8 }}
        >
          Premium accommodations across the sacred Char Dham circuit — where pilgrimage meets Himalayan comfort.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <a
            href="#booking"
            className="inline-block px-10 py-4 text-sm uppercase tracking-widest font-bold transition-all duration-300 shadow-xl"
            style={{ backgroundColor: '#c9a86c', color: '#0a1017' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#e0c48a')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#c9a86c')}
          >
            Book Your Stay
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest" style={{ color: '#d9c9b4', opacity: 0.5 }}>Scroll</span>
        <div className="w-[1px] h-10 overflow-hidden" style={{ backgroundColor: 'rgba(217,201,180,0.2)' }}>
          <motion.div
            animate={{ y: [0, 40] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-1/2"
            style={{ backgroundColor: '#d9c9b4' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
