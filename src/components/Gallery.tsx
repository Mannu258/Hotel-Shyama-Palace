import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Images } from 'lucide-react';

type Location = 'all' | 'yamunotri' | 'gangotri' | 'kedarnath';

interface GalleryImage {
  src: string;
  alt: string;
  location: Exclude<Location, 'all'>;
}

// Replace these src URLs with your real hotel photos.
// Keep the location tag on each so the filter tabs work correctly.
const IMAGES: GalleryImage[] = [
  { src: 'https://picsum.photos/seed/yam-room1/800/600', alt: 'Deluxe room, Yamunotri', location: 'yamunotri' },
  { src: 'https://picsum.photos/seed/yam-lobby/800/600', alt: 'Lobby, Yamunotri', location: 'yamunotri' },
  { src: 'https://picsum.photos/seed/yam-view/800/600', alt: 'Mountain view, Yamunotri', location: 'yamunotri' },
  { src: 'https://picsum.photos/seed/gan-room1/800/600', alt: 'Double room, Gangotri', location: 'gangotri' },
  { src: 'https://picsum.photos/seed/gan-dining/800/600', alt: 'Dining hall, Gangotri', location: 'gangotri' },
  { src: 'https://picsum.photos/seed/gan-exterior/800/600', alt: 'Exterior, Gangotri', location: 'gangotri' },
  { src: 'https://picsum.photos/seed/ked-room1/800/600', alt: 'Quad room, Kedarnath', location: 'kedarnath' },
  { src: 'https://picsum.photos/seed/ked-temple/800/600', alt: 'Temple road view, Kedarnath', location: 'kedarnath' },
  { src: 'https://picsum.photos/seed/ked-common/800/600', alt: 'Common area, Kedarnath', location: 'kedarnath' },
];

const TABS: { key: Location; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'yamunotri', label: 'Yamunotri' },
  { key: 'gangotri', label: 'Gangotri' },
  { key: 'kedarnath', label: 'Kedarnath' },
];

export default function Gallery() {
  const [active, setActive] = useState<Location>('all');
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const visible = active === 'all' ? IMAGES : IMAGES.filter(img => img.location === active);

  return (
    <section id="gallery" className="py-24" style={{ backgroundColor: '#0a1017' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Images className="w-12 h-12 mx-auto mb-6" style={{ color: '#c9a86c' }} />
          <h2 className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>Our Gallery</h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>A glimpse of every Shyama Place location</p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 border"
              style={
                active === tab.key
                  ? { backgroundColor: '#c9a86c', color: '#0a1017', borderColor: '#c9a86c' }
                  : { backgroundColor: 'transparent', color: '#d9c9b4', borderColor: '#243448' }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map(img => (
              <motion.button
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(img)}
                className="relative overflow-hidden rounded-xl group border"
                style={{ borderColor: '#243448', aspectRatio: '4 / 3' }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(10,16,23,0.85), transparent 60%)' }}
                >
                  <span className="text-sm font-medium" style={{ color: '#f5ede0' }}>{img.alt}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(10,16,23,0.92)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-auto rounded-xl border"
                style={{ borderColor: '#243448' }}
              />
              <p className="text-center mt-4 text-sm" style={{ color: '#d9c9b4' }}>{lightbox.alt}</p>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 p-2 rounded-full"
                style={{ backgroundColor: '#c9a86c' }}
                aria-label="Close"
              >
                <X className="w-5 h-5" style={{ color: '#0a1017' }} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}