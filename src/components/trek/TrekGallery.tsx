import { useState } from 'react';
import PhotoLightbox from '../PhotoLightbox';
import { GALLERY } from '../../data/trekDetails';

export default function TrekGallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {GALLERY.map((img, i) => (
          <button
            key={img.key}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View larger: ${img.alt}`}
            className="relative overflow-hidden rounded-xl group border border-[#243448] aspect-[4/3]"
          >
            <img src={img.small} srcSet={img.srcSet} sizes="(min-width: 768px) 270px, 50vw" alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <PhotoLightbox photos={GALLERY} index={index} onChange={setIndex} label="Trek gallery" />
    </>
  );
}
