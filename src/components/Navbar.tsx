import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { TREK } from '../data/trek';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Section links only exist on the homepage, so other pages link back to it.
  const home = useLocation().pathname === '/' ? '' : '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Rooms', href: '#rooms' },
    { name: 'About', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Contact', href: '#contact' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
  ].map((link) => ({ ...link, href: home + link.href }));

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        backgroundColor: isScrolled ? 'rgba(10,16,23,0.97)' : '#0a1017',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        boxShadow: isScrolled ? '0 2px 24px rgba(0,0,0,0.5)' : 'none',
        padding: isScrolled ? '14px 0' : '22px 0',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href={home || '#'} className="font-serif text-2xl lg:text-3xl font-bold tracking-wide" style={{ color: '#f5ede0' }}>
            Hotel Shyama Palace
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest font-medium transition-colors duration-200"
                style={{ color: '#d9c9b4' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a86c')}
                onMouseLeave={e => (e.currentTarget.style.color = '#d9c9b4')}
              >
                {link.name}
              </a>
            ))}
            {/* Shown from xl up, where the bar has room for one more link */}
            <a
              href={TREK.path}
              className="hidden xl:block text-sm uppercase tracking-widest font-medium transition-colors duration-200 text-[#d9c9b4] hover:text-[#c9a86c]"
            >
              Trek
            </a>
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="tel:+919310178832"
              className="flex items-center gap-2 border px-4 py-2 rounded-sm font-medium transition-all duration-200"
              style={{ color: '#c9a86c', borderColor: '#c9a86c' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#c9a86c';
                (e.currentTarget as HTMLElement).style.color = '#0a1017';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#c9a86c';
              }}
            >
              <Phone className="w-4 h-4" />
              <span>+91 93101 78832</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="focus:outline-none transition-colors"
              style={{ color: '#f5ede0' }}
            >
              {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
            style={{ backgroundColor: '#0a1017', borderColor: '#243448' }}
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base uppercase tracking-wider font-medium py-2 transition-colors"
                  style={{ color: '#d9c9b4' }}
                >
                  {link.name}
                </a>
              ))}
              <a
                href={TREK.path}
                className="block text-base uppercase tracking-wider font-medium py-2 transition-colors"
                style={{ color: '#d9c9b4' }}
              >
                {TREK.name}
              </a>
              <div className="pt-4 border-t" style={{ borderColor: '#243448' }}>
                <a
                  href="tel:+919310178832"
                  className="flex items-center gap-2 font-medium py-2"
                  style={{ color: '#c9a86c' }}
                >
                  <Phone className="w-5 h-5" />
                  +91 93101 78832
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
