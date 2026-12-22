import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { TREK } from '../data/trek';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  // Section links only exist on the homepage, so other pages link back to it.
  const home = useLocation().pathname === '/' ? '' : '/';

  return (
    <footer className="pt-20 pb-10" style={{ backgroundColor: '#0a1017' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Hotel Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2
              className="font-serif text-3xl"
              style={{ color: '#c9a86c' }}
            >
              Hotel Shyama Palace
            </h2>

            <p
              className="max-w-sm leading-relaxed"
              style={{ color: '#d9c9b4' }}
            >
              A premium mountain retreat serving pilgrims and travelers
              visiting the sacred Char Dham circuit of the Himalayas.
              Experience comfort, hospitality, and serenity surrounded by
              breathtaking mountain views.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-sm font-semibold tracking-widest uppercase mb-6"
              style={{ color: '#f5ede0' }}
            >
              Quick Links
            </h3>

            <ul className="space-y-4">
              {[
                { href: home + '#rooms', label: 'Rooms & Pricing' },
                { href: home + '#about', label: 'About Us' },
                { href: home + '#amenities', label: 'Amenities' },
                { href: home + '#gallery', label: 'Gallery' },
                { href: home + '#contact', label: 'Contact' },
                { href: TREK.path, label: TREK.name },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-300 text-sm"
                    style={{ color: '#d9c9b4' }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = '#c9a86c')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = '#d9c9b4')
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-sm font-semibold tracking-widest uppercase mb-6"
              style={{ color: '#f5ede0' }}
            >
              Contact Info
            </h3>

            <ul className="space-y-4">

              <li>
                <a
                  href="tel:+919310178832"
                  className="flex items-center gap-3 text-sm transition-colors duration-300"
                  style={{ color: '#d9c9b4' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = '#c9a86c')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = '#d9c9b4')
                  }
                >
                  <Phone
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: '#c9a86c' }}
                  />
                  +91 93101 78832
                </a>
              </li>

              <li>
                <a
                  href="mailto:shyamaplace@gmail.com"
                  className="flex items-center gap-3 text-sm transition-colors duration-300"
                  style={{ color: '#d9c9b4' }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = '#c9a86c')
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = '#d9c9b4')
                  }
                >
                  <Mail
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: '#c9a86c' }}
                  />
                  shyamaplace@gmail.com
                </a>
              </li>

              <li
                className="flex items-start gap-3 text-sm"
                style={{ color: '#d9c9b4' }}
              >
                <MapPin
                  className="w-4 h-4 flex-shrink-0 mt-0.5"
                  style={{ color: '#c9a86c' }}
                />

                <span>
                  Near Yamunotri Temple Road,
                  <br />
                  Janki Chatti,
                  <br />
                  Uttarkashi, Uttarakhand
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Footer */}

        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm"
          style={{ borderColor: '#243448' }}
        >
          <p style={{ color: 'rgba(217,201,180,0.45)' }}>
            © {currentYear} Hotel Shyama Palace. All rights reserved.{' '}
            <a href="/photo-credits" className="underline hover:text-[#c9a86c]">Photo credits</a>
          </p>

          <p
            className="flex items-center gap-1 text-center"
            style={{ color: 'rgba(217,201,180,0.45)' }}
          >
            Designed &amp; Developed by{" "}

            <a
              href="https://developer.mandeep.space"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-colors duration-300"
              style={{ color: '#c9a86c' }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = '#e0c48a')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = '#c9a86c')
              }
            >
              Mandeep Mishra
            </a>

            with

            <Heart
              className="w-4 h-4"
              fill="#c9a86c"
              style={{ color: '#c9a86c' }}
            />

            for the Himalayas.
          </p>
        </div>

      </div>
    </footer>
  );
}