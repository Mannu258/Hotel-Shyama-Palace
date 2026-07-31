import { motion, Variants } from 'framer-motion';
import { Wifi, Droplets, MountainSnow, Sparkles, UtensilsCrossed, Map } from 'lucide-react';

const amenities = [
  { icon: Wifi, title: 'Free Wi-Fi', description: 'Stay connected with loved ones even at high altitudes.' },
  { icon: Droplets, title: 'Hot Water (24/7)', description: 'Instant relief with continuous hot water access after a long trek.' },
  { icon: MountainSnow, title: 'Mountain View Rooms', description: 'Wake up to majestic, unobstructed views of the Himalayan peaks.' },
  { icon: Sparkles, title: 'Daily Housekeeping', description: 'Immaculate spaces maintained daily for your comfort and hygiene.' },
  { icon: UtensilsCrossed, title: 'Vegetarian Restaurant', description: 'Pure, nourishing sattvic meals prepared with local ingredients.' },
  { icon: Map, title: 'Guided Trek Arrangements', description: 'Expert local guides and pony/palanquin bookings available on request.' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-24" style={{ backgroundColor: '#0a1017' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm tracking-[0.2em] font-bold uppercase mb-4 block" style={{ color: '#c9a86c' }}>
            Hotel Features
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6" style={{ color: '#f5ede0' }}>
            Our Amenities
          </h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>
            Every detail at Shyama Place is curated to provide an unrivaled experience of comfort, wellness, and Himalayan serenity.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 rounded-2xl border transition-all duration-300 group cursor-default"
                style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#1f2e42';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,108,0.4)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = '#1a2635';
                  (e.currentTarget as HTMLElement).style.borderColor = '#243448';
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300"
                  style={{ backgroundColor: 'rgba(201,168,108,0.12)' }}
                >
                  <Icon className="w-7 h-7" style={{ color: '#c9a86c' }} />
                </div>
                <h3 className="text-xl font-serif mb-3" style={{ color: '#f5ede0' }}>{item.title}</h3>
                <p className="leading-relaxed" style={{ color: '#d9c9b4' }}>{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
