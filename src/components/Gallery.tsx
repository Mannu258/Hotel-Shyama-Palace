import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Images } from 'lucide-react';
import PhotoLightbox from './PhotoLightbox';
import RepresentativeBadge from './RepresentativeBadge';
import { photo, type Photo } from '../data/photos';

type Location = 'all' | 'yamunotri' | 'gangotri' | 'kedarnath';

interface GalleryImage {
  photo: Photo;
  location: Exclude<Location, 'all'>;
}

// To use your own hotel photos, add them to src/data/photos.ts and list them here.
// Keep the location tag on each so the filter tabs work correctly.
const IMAGES: GalleryImage[] = [
  { photo: photo('own-hotel-front'), location: 'yamunotri' },
  { photo: photo('own-double-room'), location: 'yamunotri' },
  { photo: photo('bath-shower'), location: 'yamunotri' },
  { photo: photo('yamunotri-temple'), location: 'yamunotri' },
  { photo: photo('yamunotri-shrine'), location: 'yamunotri' },
  { photo: photo('yamuna-river'), location: 'yamunotri' },
  { photo: photo('room-twin'), location: 'gangotri' },
  { photo: photo('room-simple'), location: 'gangotri' },
  { photo: photo('bath-basin'), location: 'gangotri' },
  { photo: photo('gangotri-town'), location: 'gangotri' },
  { photo: photo('gangotri-shrine'), location: 'gangotri' },
  { photo: photo('gangotri-temple'), location: 'gangotri' },
  { photo: photo('room-window'), location: 'kedarnath' },
  { photo: photo('room-twin-large'), location: 'kedarnath' },
  { photo: photo('bath-tiled'), location: 'kedarnath' },
  { photo: photo('kedarnath-dawn'), location: 'kedarnath' },
  { photo: photo('kedarnath-courtyard'), location: 'kedarnath' },
  { photo: photo('kedarnath-shrine'), location: 'kedarnath' },
];

const TABS: { key: Location; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'yamunotri', label: 'Yamunotri' },
  { key: 'gangotri', label: 'Gangotri' },
  { key: 'kedarnath', label: 'Kedarnath' },
];

export default function Gallery() {
  const [active, setActive] = useState<Location>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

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
          <p className="text-lg" style={{ color: '#d9c9b4' }}>Our hotel, styles of room, and the places you will visit</p>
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
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((img, i) => (
              <motion.button
                key={img.photo.key}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(i)}
                aria-label={`View larger: ${img.photo.alt}`}
                className="relative overflow-hidden rounded-xl group border"
                style={{ borderColor: '#243448', aspectRatio: '4 / 3' }}
              >
                <img
                  src={img.photo.small}
                  srcSet={img.photo.srcSet}
                  sizes="(min-width: 1024px) 400px, 50vw"
                  alt={img.photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 flex items-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to bottom, rgba(10,16,23,0.85), transparent 60%)' }}
                >
                  <span className="text-sm font-medium" style={{ color: '#f5ede0' }}>{img.photo.alt}</span>
                </div>
                {img.photo.representative && <RepresentativeBadge />}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <PhotoLightbox photos={visible.map(img => img.photo)} index={lightbox} onChange={setLightbox} label="Hotel gallery" />
    </section>
  );
}