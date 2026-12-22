import { motion, Variants } from 'framer-motion';
import { Bed, Users, SquareSquare } from 'lucide-react';
import RepresentativeBadge from './RepresentativeBadge';
import { photo } from '../data/photos';

const rooms = [
  {
    id: 'single',
    name: 'Single Room',
    price: '₹799',
    tagline: 'Peaceful single occupancy with mountain view',
    capacity: 1,
    size: '150 sq ft',
    image: photo('room-single'),
  },
  {
    id: 'double',
    name: 'Double Room',
    price: '₹999',
    tagline: 'Spacious room for two with shared balcony',
    capacity: 2,
    size: '200 sq ft',
    image: photo('own-double-room'),
  },
  {
    id: 'triple',
    name: 'Triple Room',
    price: '₹1,199',
    tagline: 'Comfortable for families or groups of three',
    capacity: 3,
    size: '280 sq ft',
    image: photo('room-triple'),
  },
  {
    id: 'quad',
    name: 'Quad Room',
    price: '₹1,399',
    tagline: 'Expansive suite for four guests',
    capacity: 4,
    size: '350 sq ft',
    image: photo('room-quad'),
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Rooms() {
  return (
    <section id="rooms" className="py-24" style={{ backgroundColor: '#0f1923' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm tracking-[0.2em] font-bold uppercase mb-4 block" style={{ color: '#c9a86c' }}>
            Accommodations
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6" style={{ color: '#f5ede0' }}>
            Rest &amp; Rejuvenate
          </h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>
            Choose the perfect sanctuary for your stay. Every room offers warmth, cleanliness, and breathtaking views of the Himalayan landscape.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              variants={itemVariants}
              className="rounded-2xl overflow-hidden border transition-all duration-300 group"
              style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1f2e42')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#1a2635')}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image.src}
                  srcSet={room.image.srcSet}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={`${room.name}: ${room.image.alt}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                {room.image.representative && <RepresentativeBadge />}
                <div className="absolute top-4 right-4 px-4 py-2 rounded-full z-10 backdrop-blur-sm" style={{ backgroundColor: 'rgba(10,16,23,0.85)' }}>
                  <span className="font-bold text-lg" style={{ color: '#c9a86c' }}>{room.price}</span>
                  <span className="text-sm" style={{ color: '#d9c9b4' }}> / night</span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-serif mb-2" style={{ color: '#f5ede0' }}>{room.name}</h3>
                <p className="mb-6 h-12" style={{ color: '#d9c9b4' }}>{room.tagline}</p>

                <div className="flex items-center gap-6 mb-8 text-sm" style={{ color: '#d9c9b4' }}>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" style={{ color: '#c9a86c' }} />
                    <span>Up to {room.capacity} Guests</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <SquareSquare className="w-4 h-4" style={{ color: '#c9a86c' }} />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bed className="w-4 h-4" style={{ color: '#c9a86c' }} />
                    <span>Premium Beds</span>
                  </div>
                </div>

                <a
                  href="#booking"
                  className="block w-full text-center border-2 py-3 font-medium uppercase tracking-wider text-sm transition-all duration-300"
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
                  Select Room
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-sm text-center mt-8" style={{ color: '#d9c9b4' }}>
          Representative photos show a similar type of room at another hotel. Your room will look different.
        </p>
      </div>
    </section>
  );
}
