import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LocationSwitcher from './components/LocationSwitcher';
import Rooms from './components/Rooms';
import BookingForm from './components/BookingForm';
import About from './components/About';
import Amenities from './components/Amenities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Review from './components/Review';
import Gallery from './components/Gallery';
import NotFound from './pages/NotFound';
import Food from './pages/Food';
import CheckIn from './pages/CheckIn';
import TrekPopup from './components/trek/TrekPopup';
import { TREK } from './data/trek';
import { photo } from './data/photos';

// Loaded only when someone opens the trek page, so the homepage stays light.
const GulabiKanthaTrek = lazy(() => import('./pages/GulabiKanthaTrek'));
const PhotoCredits = lazy(() => import('./pages/PhotoCredits'));

export const LOCATIONS = [
  {
    id: 'yamunotri',
    name: 'Yamunotri',
    image: photo('bandarpunch').src,
    banner: photo('yamunotri-road'),
    description:
      'A serene sanctuary nestled near the sacred Yamunotri temple route at 3,293 m. Our guesthouse sits along the pilgrim trail, offering warm rooms, hot meals, and restorative rest before or after your holy trek to the source of the Yamuna.',
  },
  {
    id: 'gangotri',
    name: 'Gangotri',
    image: photo('gangotri-valley').src,
    banner: photo('gangotri-river'),
    description:
      'Set in the breathtaking Bhagirathi valley at 3,048 m, our Gangotri property combines modern comforts with high-altitude wilderness. Wake up to views of the mighty Bhagirathi peaks and glaciers that feed the sacred Ganges.',
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    image: photo('kedarnath-mandir').src,
    banner: photo('kedarnath-range'),
    description:
      'A deeply restorative retreat at the foot of the Kedarnath valley at 3,583 m. Our property is designed to prepare you for the majestic ascent to the Kedarnath shrine — warm, nourishing, and deeply peaceful.',
  },
];

function Home() {
  const [activeId, setActiveId] = useState(LOCATIONS[0].id);
  const activeLocation = LOCATIONS.find((l) => l.id === activeId) || LOCATIONS[0];

  // Links from other pages, such as /#rooms, arrive before the sections exist.
  useEffect(() => {
    const { hash } = window.location;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f1923' }}>
      <Navbar />
      <Hero activeLocation={activeLocation} />
      <LocationSwitcher
        locations={LOCATIONS}
        activeId={activeId}
        setActiveId={setActiveId}
        activeLocation={activeLocation}
      />
      <Rooms />
      <BookingForm />
      <About />
      <Amenities />
      <Gallery />
      <Contact />
      <Review />
      <Footer />
      <TrekPopup />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food" element={<Food />} />
        <Route path="/checkin" element={<CheckIn />} />
        <Route
          path={TREK.path}
          element={
            <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: '#0f1923' }} />}>
              <GulabiKanthaTrek />
            </Suspense>
          }
        />
        <Route
          path="/photo-credits"
          element={
            <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: '#0f1923' }} />}>
              <PhotoCredits />
            </Suspense>
          }
        />
        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;