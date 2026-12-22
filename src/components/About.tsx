import { motion } from 'framer-motion';
import { photo } from '../data/photos';

const front = photo('own-hotel-front');

export default function About() {
  return (
    <section id="about" className="py-24" style={{ backgroundColor: '#0f1923' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-t-[50%] rounded-b-2xl border-4 shadow-2xl"
              style={{ borderColor: '#243448' }}
            >
              <img
                src={front.src}
                srcSet={front.srcSet}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={front.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full blur-2xl -z-10"
              style={{ backgroundColor: 'rgba(201,168,108,0.08)' }}
            />
            <div
              className="absolute top-12 -left-6 w-24 h-48 border-l-2 border-t-2 rounded-tl-[100px] -z-10"
              style={{ borderColor: 'rgba(201,168,108,0.25)' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <span
              className="text-sm tracking-[0.2em] font-bold uppercase mb-4 block"
              style={{ color: '#c9a86c' }}
            >
              Our Story
            </span>
            <h2
              className="text-4xl md:text-5xl font-serif mb-8 leading-tight"
              style={{ color: '#f5ede0' }}
            >
              A Sanctuary Among the Peaks
            </h2>

            <div className="space-y-6 text-lg leading-relaxed" style={{ color: '#d9c9b4' }}>
              <p>
                Nestled in the heart of the Himalayas, Hotel Shyama Palace offers a haven of comfort and serenity for pilgrims and travelers exploring the sacred Char Dham circuit. With warm hospitality, modern amenities, and a deep respect for the spiritual significance of these ancient routes, we ensure your stay is as uplifting as your journey.
              </p>
              <p>
                Our properties at Yamunotri, Gangotri, and Kedarnath are thoughtfully designed to provide a restorative retreat after a day of exploration — combining authentic mountain architecture with every modern comfort you need.
              </p>
            </div>

            <div
              className="mt-12 grid grid-cols-2 gap-8 py-8 border-t border-b"
              style={{ borderColor: '#243448' }}
            >
              <div>
                <p className="text-4xl font-serif mb-2" style={{ color: '#c9a86c' }}>3</p>
                <p className="text-sm uppercase tracking-wider font-medium" style={{ color: '#d9c9b4' }}>
                  Sacred Locations
                </p>
              </div>
              <div>
                <p className="text-4xl font-serif mb-2" style={{ color: '#c9a86c' }}>15+</p>
                <p className="text-sm uppercase tracking-wider font-medium" style={{ color: '#d9c9b4' }}>
                  Years of Hospitality
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
