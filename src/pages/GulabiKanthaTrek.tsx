import { useEffect, useLayoutEffect, useState } from 'react';
import { Check, ChevronDown, Phone, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TrekBookingForm from '../components/trek/TrekBookingForm';
import TrekGallery from '../components/trek/TrekGallery';
import { TREK, trekPrice } from '../data/trek';
import {
  EXCLUDED, FAQS, HIGHLIGHTS, INCLUDED, ITINERARY, PACKING, ROUTE, SAFETY, STATS,
} from '../data/trekDetails';

const TITLE = 'Gulabi Kantha Trek: 5-Day Itinerary & Booking | Hotel Shyama Palace';
const TABS = [
  ['overview', 'Overview'], ['itinerary', 'Itinerary'], ['route', 'Route'], ['pricing', 'Pricing'],
  ['gallery', 'Gallery'], ['safety', 'Safety'], ['packing', 'Packing'], ['faqs', 'FAQs'],
];

const structuredData = () => {
  const url = window.location.origin + TREK.path;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: TREK.name,
        url,
        image: `${window.location.origin}/images/photos/trek-social-card.jpg`,
        description: 'A five-day trek from Hanuman Chatti in Uttarkashi to the summit of Gulabi Kantha.',
        itinerary: {
          '@type': 'ItemList',
          itemListElement: ITINERARY.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.title })),
        },
        provider: { '@type': 'LodgingBusiness', name: 'Hotel Shyama Palace', telephone: '+919310178832', url: window.location.origin },
        ...(TREK.pricePerPerson !== null && {
          offers: { '@type': 'Offer', price: TREK.pricePerPerson, priceCurrency: 'INR', url },
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
          { '@type': 'ListItem', position: 2, name: TREK.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
};

/** Height of the fixed site header, so sticky elements sit just below it. */
function useHeaderHeight() {
  const [height, setHeight] = useState(80);
  useLayoutEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;
    const measure = () => setHeight(Math.round(header.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);
  return height;
}

function useActiveSection() {
  const [active, setActive] = useState('overview');
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    TABS.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return active;
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <span className="text-sm tracking-[0.2em] font-bold uppercase mb-3 block" style={{ color: '#c9a86c' }}>{eyebrow}</span>
      <h2 id={`${id}-title`} className="text-3xl md:text-4xl font-serif mb-6" style={{ color: '#f5ede0' }}>{title}</h2>
      {children}
    </section>
  );
}

function Accordion({ title, meta, children, open }: { title: React.ReactNode; meta?: React.ReactNode; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-[#243448] bg-[#1a2635] open:border-[rgba(201,168,108,0.4)]">
      <summary className="flex items-start justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          {title}
          {meta}
        </div>
        <ChevronDown className="w-5 h-5 mt-1 flex-shrink-0 transition-transform duration-300 group-open:rotate-180" style={{ color: '#c9a86c' }} />
      </summary>
      <div className="px-5 sm:px-6 pb-6 leading-relaxed" style={{ color: '#d9c9b4' }}>{children}</div>
    </details>
  );
}

const card = 'rounded-2xl border border-[#243448] bg-[#1a2635] p-6';
const goldButton = 'block text-center py-4 px-6 text-sm uppercase tracking-widest font-bold transition-colors duration-300 bg-[#c9a86c] hover:bg-[#e0c48a] text-[#0a1017]';
const outlineButton = 'flex items-center justify-center gap-2 py-3 px-6 text-sm uppercase tracking-wider font-medium border-2 border-[#c9a86c] text-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a1017] transition-colors duration-300';

export default function GulabiKanthaTrek() {
  const headerHeight = useHeaderHeight();
  const active = useActiveSection();
  const price = trekPrice();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = TITLE;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData());
    document.head.appendChild(script);

    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });

    return () => { document.title = previousTitle; script.remove(); };
  }, []);

  // Keep the active tab visible on small screens, where the tab bar scrolls sideways.
  useEffect(() => {
    const bar = document.getElementById('trek-tabs');
    const tab = bar?.querySelector<HTMLElement>('[aria-current]');
    if (bar && tab) bar.scrollTo({ left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f1923', ['--trek-offset' as string]: `${headerHeight + 72}px` }}>
      <Navbar />
      <main className="[&_section]:scroll-mt-[var(--trek-offset)]">
        {/* Hero */}
        <div className="relative min-h-[88svh] flex items-end overflow-hidden">
          <img src={TREK.photo.src} srcSet={TREK.photo.srcSet} sizes="100vw" alt={TREK.photo.alt} width={TREK.photo.width} height={TREK.photo.height}
            fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,16,23,0.35) 0%, rgba(10,16,23,0.45) 50%, #0f1923 100%)' }} />
          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14">
            <nav aria-label="Breadcrumb" className="text-sm mb-5" style={{ color: '#d9c9b4' }}>
              <a href="/" className="hover:text-[#c9a86c]">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">{TREK.name}</span>
            </nav>
            <span className="block font-medium tracking-[0.2em] uppercase text-sm mb-4" style={{ color: '#e0c48a' }}>{TREK.region}</span>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight drop-shadow-2xl mb-5" style={{ color: '#f5ede0' }}>{TREK.name}</h1>
            <p className="text-lg max-w-2xl leading-relaxed mb-8" style={{ color: '#f5ede0' }}>
              Five days, two forest and meadow camps, and a snow-covered summit high above the Yamuna.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <a href="#booking" className={goldButton}>Book Now</a>
              <a href="#itinerary" className={`${outlineButton} bg-[rgba(10,16,23,0.6)]`}>View Itinerary</a>
            </div>
            <p className="text-xs mt-8" style={{ color: '#d9c9b4' }}>Photo: {TREK.photoPlace}</p>
          </div>
        </div>

        {/* Key facts */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <dl className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-px rounded-2xl overflow-hidden border border-[#243448] bg-[#243448]">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="p-5 bg-[#1a2635]">
                <dt className="flex items-center gap-2 text-xs uppercase tracking-wider mb-2" style={{ color: '#d9c9b4' }}>
                  <Icon className="w-4 h-4" style={{ color: '#c9a86c' }} aria-hidden="true" /> {label}
                </dt>
                <dd className="font-serif text-lg" style={{ color: '#f5ede0' }}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Section tabs */}
        <nav aria-label="Trek page sections" className="sticky z-30 border-y backdrop-blur-sm" style={{ top: headerHeight - 1, backgroundColor: 'rgba(10,16,23,0.96)', borderColor: '#243448' }}>
          <div id="trek-tabs" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto [scrollbar-width:none]">
            {TABS.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                className={`px-4 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${active === id ? 'text-[#c9a86c] border-[#c9a86c]' : 'text-[#d9c9b4] border-transparent hover:text-[#f5ede0]'}`}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
          <div className="space-y-20 min-w-0">
            <Section id="overview" eyebrow="Overview" title="A quiet snow trek in the Yamuna valley">
              <div className="space-y-5 text-lg leading-relaxed" style={{ color: '#d9c9b4' }}>
                <p>
                  Gulabi Kantha rises above Hanuman Chatti, on the road to Yamunotri. Most travellers pass through this valley for the
                  temple and never look up at the ridge. Those who do find a trail that moves from village fields to old forest, then to
                  open meadow and a wide, snowy summit.
                </p>
                <p>
                  It is a good choice for a first Himalayan winter trek: no technical climbing, but enough height, cold and distance to
                  feel like a real achievement.
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-4 mt-10">
                {HIGHLIGHTS.map(({ photo, title, text }) => (
                  <li key={title} className={`${card} overflow-hidden`}>
                    <img src={photo.small} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async"
                      className="block w-[calc(100%+3rem)] max-w-none -mx-6 -mt-6 mb-6 aspect-[16/9] object-cover" />
                    <h3 className="text-xl font-serif mb-2" style={{ color: '#f5ede0' }}>{title}</h3>
                    <p className="leading-relaxed" style={{ color: '#d9c9b4' }}>{text}</p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="itinerary" eyebrow="Day by day" title="Five-day itinerary">
              <ol className="space-y-4">
                {ITINERARY.map((day, i) => (
                  <li key={day.title}>
                    <Accordion
                      open={i === 0}
                      title={
                        <h3 className="text-lg sm:text-xl font-serif" style={{ color: '#f5ede0' }}>
                          <span className="block text-xs font-sans font-semibold uppercase tracking-widest mb-1" style={{ color: '#c9a86c' }}>Day {i + 1}</span>
                          {day.title}
                        </h3>
                      }
                      meta={
                        <p className="text-sm mt-2" style={{ color: '#d9c9b4' }}>{day.travel} · {day.time}</p>
                      }
                    >
                      <p>{day.text}</p>
                      <p className="mt-4 text-sm" style={{ color: '#f5ede0' }}>Altitude: {day.altitude} · Stay: {day.stay}</p>
                    </Accordion>
                  </li>
                ))}
              </ol>
              <p className="text-sm mt-5" style={{ color: '#d9c9b4' }}>
                Distances, times and altitudes are approximate. Snow, weather and road conditions can change the plan.
              </p>
            </Section>

            <Section id="route" eyebrow="On the ground" title="Route and how to reach">
              <ol className="grid sm:grid-cols-4 gap-6 sm:gap-0 mb-10">
                {ROUTE.map((stop, i) => (
                  <li key={stop.place} className="relative pl-8 sm:pl-0 sm:pt-8 sm:pr-4">
                    {i < ROUTE.length - 1 && (
                      <span aria-hidden="true" className="absolute left-[7px] top-4 -bottom-8 w-0.5 sm:w-auto sm:h-0.5 sm:left-2 sm:right-[-8px] sm:top-[7px] sm:bottom-auto bg-[#243448]" />
                    )}
                    <span aria-hidden="true" className="absolute left-0 top-1.5 sm:top-0 w-4 h-4 rounded-full border-2 border-[#c9a86c]"
                      style={{ backgroundColor: i === ROUTE.length - 1 ? '#c9a86c' : '#0f1923' }} />
                    <p className="font-serif text-lg" style={{ color: '#f5ede0' }}>{stop.place}</p>
                    <p className="text-sm" style={{ color: '#c9a86c' }}>{stop.altitude}</p>
                    <p className="text-sm" style={{ color: '#d9c9b4' }}>{stop.note}</p>
                  </li>
                ))}
              </ol>
              <div className="space-y-4 leading-relaxed" style={{ color: '#d9c9b4' }}>
                <p><strong style={{ color: '#f5ede0' }}>To Dehradun:</strong> regular trains and buses run from Delhi, and Jolly Grant is the nearest airport.</p>
                <p><strong style={{ color: '#f5ede0' }}>To Hanuman Chatti:</strong> about 160–180 km by road through Mussoorie and Barkot, usually 6–7 hours. Start early, as winter evenings are short and icy.</p>
                <p><strong style={{ color: '#f5ede0' }}>Near our hotel:</strong> Hotel Shyama Palace is at Janki Chatti, about 8 km further up the same valley.</p>
              </div>
            </Section>

            <Section id="pricing" eyebrow="Pricing" title={price ? `${price} per person` : 'Price on request'}>
              <p className="text-lg leading-relaxed mb-8" style={{ color: '#d9c9b4' }}>
                {price ? 'The final amount depends on' : 'Your quote depends on'} group size, dates and transport. We confirm the price and
                everything it covers in writing before you pay.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className={card}>
                  <h3 className="text-xl font-serif mb-5" style={{ color: '#f5ede0' }}>Usually included</h3>
                  <ul className="space-y-3">
                    {INCLUDED.map(item => (
                      <li key={item} className="flex gap-3" style={{ color: '#d9c9b4' }}><Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#c9a86c' }} aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
                <div className={card}>
                  <h3 className="text-xl font-serif mb-5" style={{ color: '#f5ede0' }}>Not included</h3>
                  <ul className="space-y-3">
                    {EXCLUDED.map(item => (
                      <li key={item} className="flex gap-3" style={{ color: '#d9c9b4' }}><X className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#8a97a8]" aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>

            <Section id="gallery" eyebrow="Gallery" title="The trek in pictures">
              <TrekGallery />
              <p className="text-sm mt-4" style={{ color: '#d9c9b4' }}>These photographs show nearby peaks and trails in Uttarkashi, not Gulabi Kantha itself. <a href="/photo-credits" className="underline hover:text-[#c9a86c]">Photo credits</a></p>
            </Section>

            <Section id="safety" eyebrow="Safety" title="Walk well, come back well">
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {SAFETY.map(item => (
                  <div key={item.title} className="border-l-2 border-[#c9a86c] pl-5">
                    <dt className="text-xl font-serif mb-2" style={{ color: '#f5ede0' }}>{item.title}</dt>
                    <dd className="leading-relaxed" style={{ color: '#d9c9b4' }}>{item.text}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section id="packing" eyebrow="Packing list" title="What to bring">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PACKING.map(({ group, items }) => (
                  <div key={group} className={card}>
                    <h3 className="text-xl font-serif mb-4" style={{ color: '#f5ede0' }}>{group}</h3>
                    <ul className="space-y-2 list-disc pl-5 marker:text-[#c9a86c]" style={{ color: '#d9c9b4' }}>
                      {items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="faqs" eyebrow="Questions" title="Frequently asked questions">
              <div className="space-y-3">
                {FAQS.map(f => (
                  <Accordion key={f.q} title={<h3 className="text-lg font-serif" style={{ color: '#f5ede0' }}>{f.q}</h3>}>
                    <p>{f.a}</p>
                  </Accordion>
                ))}
              </div>
            </Section>
          </div>

          {/* Booking card: stays in view on large screens */}
          <aside className="hidden lg:block">
            <div className={`${card} sticky`} style={{ top: 'calc(var(--trek-offset) + 8px)' }}>
              <p className="text-sm mb-1" style={{ color: '#d9c9b4' }}>{price ? 'Price per person' : 'Pricing'}</p>
              <p className="text-3xl font-serif mb-5" style={{ color: '#c9a86c' }}>{price ?? 'On request'}</p>
              <ul className="space-y-3 text-sm mb-6 pt-5 border-t border-[#243448]" style={{ color: '#d9c9b4' }}>
                {STATS.filter(s => ['Duration', 'Grade', 'Starts at'].includes(s.label)).map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-3"><Icon className="w-4 h-4" style={{ color: '#c9a86c' }} aria-hidden="true" />{value}</li>
                ))}
              </ul>
              <a href="#booking" className={`${goldButton} mb-3`}>Book Now</a>
              <a href="tel:+919310178832" className={outlineButton}><Phone className="w-4 h-4" /> Call us</a>
            </div>
          </aside>
        </div>

        {/* Booking */}
        <section id="booking" aria-labelledby="booking-title" className="py-20" style={{ backgroundColor: '#0a1017' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 id="booking-title" className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>Request Your Trek</h2>
              <p className="text-lg" style={{ color: '#d9c9b4' }}>Tell us when you want to go, and we will call you to plan the details.</p>
            </div>
            <div className="rounded-2xl shadow-2xl p-6 md:p-10 border" style={{ backgroundColor: '#1a2635', borderColor: '#243448' }}>
              <TrekBookingForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Booking bar for phones and tablets */}
      <div className="lg:hidden sticky bottom-0 z-40 border-t px-4 py-3 flex items-center justify-between gap-4" style={{ backgroundColor: 'rgba(10,16,23,0.97)', borderColor: '#243448' }}>
        <p className="font-serif text-lg" style={{ color: '#c9a86c' }}>{price ? `${price} / person` : 'Price on request'}</p>
        <a href="#booking" className="py-3 px-6 text-sm uppercase tracking-widest font-bold bg-[#c9a86c] text-[#0a1017]">Book Now</a>
      </div>
    </div>
  );
}
