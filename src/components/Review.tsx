import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Review {
  name: string;
  location: 'Yamunotri' | 'Gangotri' | 'Kedarnath';
  rating: number; // 1-5
  text: string;
}

// Replace with your real guest reviews
const REVIEWS: Review[] = [
  {
    name: 'Ramesh Sharma',
    location: 'Yamunotri',
    rating: 5,
    text: 'Clean rooms, warm blankets, and the staff arranged a hot meal right after our trek. Exactly what we needed after the climb.',
  },
  {
    name: 'Priya Nair',
    location: 'Kedarnath',
    rating: 5,
    text: 'Booked last minute during peak season and they still found us a quad room. Very close to the temple road, easy walk.',
  },
  {
    name: 'Anil Verma',
    location: 'Gangotri',
    rating: 4,
    text: 'Good value for the price. Hot water worked both mornings, and the dining hall food was simple but tasty.',
  },
  {
    name: 'Sunita Rawat',
    location: 'Yamunotri',
    rating: 5,
    text: 'Booking on WhatsApp was quick and they confirmed within the hour. Room was ready exactly on check-in time.',
  },
  {
    name: 'Deepak Joshi',
    location: 'Kedarnath',
    rating: 4,
    text: 'Basic but comfortable. Staff helped us rebook an extra night when our return got delayed by weather.',
  },
  {
    name: 'Meena Thakur',
    location: 'Gangotri',
    rating: 5,
    text: 'Peaceful location, very close to the ghat. Would stay again on our next Char Dham trip.',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4"
          style={{
            color: '#c9a86c',
            fill: i < count ? '#c9a86c' : 'transparent',
          }}
        />
      ))}
    </div>
  );
}

const REVIEWS_PER_PAGE = 9; // shows in a clean 3x3 grid; pagination kicks in once there are more than this

export default function Reviews() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(REVIEWS.length / REVIEWS_PER_PAGE);
  const visible = REVIEWS.slice(page * REVIEWS_PER_PAGE, page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE);

  const goToPage = (next: number) => {
    setPage(Math.max(0, Math.min(totalPages - 1, next)));
  };

  return (
    <section id="reviews" className="py-24" style={{ backgroundColor: '#0f1923' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Quote className="w-12 h-12 mx-auto mb-6" style={{ color: '#c9a86c' }} />
          <h2 className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>What Guests Say</h2>
          <p className="text-lg" style={{ color: '#d9c9b4' }}>Real stays, across all three Char Dham locations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {visible.map((review, i) => (
              <motion.div
                key={page + '-' + review.name + i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="rounded-2xl p-8 border flex flex-col justify-between"
                style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}
              >
                <div>
                  <Stars count={review.rating} />
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: '#d9c9b4' }}>
                    "{review.text}"
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t" style={{ borderColor: '#243448' }}>
                  <p className="font-serif text-lg" style={{ color: '#f5ede0' }}>{review.name}</p>
                  <p className="text-xs font-semibold uppercase tracking-widest mt-1" style={{ color: '#c9a86c' }}>
                    Stayed at {review.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={() => goToPage(page - 1)}
              disabled={page === 0}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: '#243448', color: '#d9c9b4' }}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <span className="text-sm" style={{ color: '#d9c9b4' }}>
              Page {page + 1} of {totalPages}
            </span>

            <button
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages - 1}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ borderColor: '#243448', color: '#d9c9b4' }}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}