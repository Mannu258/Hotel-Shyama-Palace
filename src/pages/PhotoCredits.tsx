import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CREDITED_PHOTOS } from '../data/photos';

export default function PhotoCredits() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Photo Credits | Hotel Shyama Palace';
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0f1923' }}>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24">
        <h1 className="text-4xl md:text-5xl font-serif mb-4" style={{ color: '#f5ede0' }}>Photo Credits</h1>
        <p className="text-lg max-w-2xl leading-relaxed mb-12" style={{ color: '#d9c9b4' }}>
          Our thanks to these photographers. Their pictures were resized and compressed for this website, and some were cropped.
          Each edited picture stays under the licence shown.
        </p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CREDITED_PHOTOS.map(p => (
            <li key={p.key} className="rounded-2xl overflow-hidden border border-[#243448] bg-[#1a2635]">
              <img src={p.small} alt="" width={p.width} height={p.height} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
              <div className="p-5 text-sm leading-relaxed" style={{ color: '#d9c9b4' }}>
                <p className="mb-2" style={{ color: '#f5ede0' }}>{p.alt}</p>
                <p className="break-words">
                  Photo by {p.author},{' '}
                  <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#c9a86c]">{p.license}</a>
                  {' · '}
                  <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#c9a86c]">Original</a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
