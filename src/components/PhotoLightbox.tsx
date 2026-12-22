import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { photoCaption, type Photo } from '../data/photos';

interface Props {
  photos: Photo[];
  index: number | null; // null means closed
  onChange: (index: number | null) => void;
  label: string;
}

const button = 'w-11 h-11 flex-shrink-0 rounded-full flex items-center justify-center border border-[#243448] text-[#f5ede0] hover:border-[#c9a86c] transition-colors';

export default function PhotoLightbox({ photos, index, onChange, label }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const current = index === null ? null : photos[index];

  // The page's own scroll is locked only while the native dialog is open.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = '';
    };
  }, [open]);

  const move = (step: number) => {
    if (index !== null) onChange((index + step + photos.length) % photos.length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={() => onChange(null)}
      onClick={e => { if (e.target === e.currentTarget) onChange(null); }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}
      onTouchStart={e => { touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={e => {
        if (touchX.current === null) return;
        const distance = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
      }}
      className="m-auto w-[min(92vw,56rem)] bg-transparent backdrop:bg-[rgba(10,16,23,0.92)]"
    >
      {current && index !== null && (
        <>
          <img key={current.key} src={current.src} alt={current.alt} width={current.width} height={current.height}
            className="w-full h-auto max-h-[72vh] object-contain" />
          <div className="flex items-center justify-between gap-3 mt-4">
            <button type="button" onClick={() => move(-1)} aria-label="Previous image" className={button}><ChevronLeft className="w-5 h-5" /></button>
            <p className="text-center text-sm" aria-live="polite" style={{ color: '#d9c9b4' }}>
              {photoCaption(current)} ({index + 1} of {photos.length})
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => move(1)} aria-label="Next image" className={button}><ChevronRight className="w-5 h-5" /></button>
              <button type="button" onClick={() => onChange(null)} aria-label="Close gallery" className={button}><X className="w-5 h-5" /></button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
