import { motion, AnimatePresence } from 'framer-motion';
import type { Photo } from '../data/photos';

interface Location {
  id: string;
  name: string;
  banner: Photo;
  description: string;
}

interface Props {
  locations: Location[];
  activeId: string;
  setActiveId: (id: string) => void;
  activeLocation: Location;
}

export default function LocationSwitcher({ locations, activeId, setActiveId, activeLocation }: Props) {
  return (
    <section id="destinations" style={{ backgroundColor: '#0f1923' }}>
      {/* Sticky tab bar */}
      <div
        className="sticky top-[72px] z-30 backdrop-blur-sm border-b"
        style={{ backgroundColor: 'rgba(10,16,23,0.96)', borderColor: '#243448' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-1 sm:gap-2 py-2">
            {locations.map((loc) => {
              const isActive = loc.id === activeId;
              return (
                <button
                  key={loc.id}
                  onClick={() => setActiveId(loc.id)}
                  className="relative px-6 sm:px-10 py-3 text-sm sm:text-base font-medium tracking-wide transition-all duration-300 rounded-sm"
                  style={
                    isActive
                      ? { backgroundColor: '#c9a86c', color: '#0a1017', transform: 'scale(1.03)', boxShadow: '0 4px 14px rgba(201,168,108,0.25)' }
                      : { color: '#d9c9b4' }
                  }
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#f5ede0'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#d9c9b4'; }}
                >
                  {loc.name}
                  {isActive && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                      style={{ backgroundColor: 'rgba(10,16,23,0.3)' }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="relative"
        >
          {/* Mountain photo */}
          <div className="relative h-[55vh] md:h-[65vh] overflow-hidden">
            <motion.img
              src={activeLocation.banner.src}
              srcSet={activeLocation.banner.srcSet}
              sizes="100vw"
              alt={activeLocation.banner.alt}
              initial={{ scale: 1.06, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full h-full object-cover object-center"
            />
            {/* Gradient to dark-slate */}
            <div
              className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
              style={{ background: 'linear-gradient(to bottom, transparent 0%, #0f1923 100%)' }}
            />
            <div className="absolute inset-0 bg-black/30" />

            {/* Location name */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="text-sm font-medium tracking-[0.2em] uppercase mb-3"
                style={{ color: '#c9a86c' }}
              >
                Our Destination
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-4xl md:text-6xl font-serif drop-shadow-xl"
                style={{ color: '#f5ede0' }}
              >
                Shyama Place, {activeLocation.name}
              </motion.h2>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 pt-4 text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg leading-relaxed"
              style={{ color: '#d9c9b4' }}
            >
              {activeLocation.description}
            </motion.p>
            <motion.a
              href="#booking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="inline-block mt-8 px-8 py-3 text-sm uppercase tracking-widest font-medium border-2 transition-colors duration-300"
              style={{ borderColor: '#c9a86c', color: '#c9a86c' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#c9a86c';
                (e.currentTarget as HTMLElement).style.color = '#0a1017';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#c9a86c';
              }}
            >
              Book at {activeLocation.name}
            </motion.a>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
