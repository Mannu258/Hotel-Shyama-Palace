import { useState } from 'react';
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

export const LOCATIONS = [
  {
    id: 'yamunotri',
    name: 'Yamunotri',
    image: '/images/Yamunotri.jpg?auto=format&fit=crop&q=80&w=1600',
    description:
      'A serene sanctuary nestled near the sacred Yamunotri temple route at 3,293 m. Our guesthouse sits along the pilgrim trail, offering warm rooms, hot meals, and restorative rest before or after your holy trek to the source of the Yamuna.',
  },
  {
    id: 'gangotri',
    name: 'Gangotri',
    image: '/images/Gangotri.jpg?auto=format&fit=crop&q=80&w=1600',
    description:
      'Set in the breathtaking Bhagirathi valley at 3,048 m, our Gangotri property combines modern comforts with high-altitude wilderness. Wake up to views of the mighty Bhagirathi peaks and glaciers that feed the sacred Ganges.',
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath',
    image: '/images/Kedarnath.jpg?auto=format&fit=crop&q=80&w=1600',
    description:
      'A deeply restorative retreat at the foot of the Kedarnath valley at 3,583 m. Our property is designed to prepare you for the majestic ascent to the Kedarnath shrine — warm, nourishing, and deeply peaceful.',
  },
];

function Home() {
  const [activeId, setActiveId] = useState(LOCATIONS[0].id);
  const activeLocation = LOCATIONS.find((l) => l.id === activeId) || LOCATIONS[0];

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
        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;