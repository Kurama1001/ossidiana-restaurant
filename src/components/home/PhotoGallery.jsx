import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { X, ChevronLeft, ChevronRight, Film } from 'lucide-react';
import CompressedImage from '@/components/ui/CompressedImage';

const focalClass = { top: 'object-top', center: 'object-center', bottom: 'object-bottom' };

function GalleryMedia({ item, className, onClick }) {
  const focal = focalClass[item.focalPoint || 'center'];
  const alt = item.caption ? `${item.caption}, Ossidiana Restaurant` : 'Ossidiana Restaurant, Galleria';
  // Apertura accessibile anche da tastiera
  const openProps = onClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': `Apri in grande: ${alt}`,
        onKeyDown: (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(e);
          }
        },
      }
    : {};
  if (item.type === 'video') {
    return (
      <div className={`relative ${className}`} onClick={onClick} {...openProps}>
        <video src={item.url} muted playsInline loop autoPlay aria-label={alt} className={`w-full h-full object-cover ${focal}`} />
        <div className="absolute inset-0 flex items-center justify-center">
          <Film size={28} className="text-white/60" />
        </div>
      </div>
    );
  }
  return (
    <CompressedImage src={item.url} alt={alt} maxDim={1280}
      className={`w-full h-full object-cover ${focal} ${className}`}
      onClick={onClick}
      {...openProps}
    />
  );
}

function Carousel({ items, onOpen }) {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(null);

  const prev = () => setCurrent(i => (i - 1 + items.length) % items.length);
  const next = () => setCurrent(i => (i + 1) % items.length);
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStart.current = null;
  };

  if (!items.length) return null;

  return (
    <div className="relative overflow-hidden rounded-sm" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
        {items.map((item, i) => (
          <div key={item.id} className="w-full h-72 shrink-0 cursor-pointer overflow-hidden">
            {/* Carica solo la slide corrente e le adiacenti per non scaricare tutta la galleria */}
            {Math.abs(i - current) <= 1 || Math.abs(i - current) >= items.length - 1 ? (
              <GalleryMedia item={item} className="cursor-pointer" onClick={() => onOpen(item)} />
            ) : null}
          </div>
        ))}
      </div>
      <button onClick={prev} aria-label="Foto precedente" className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors">
        <ChevronLeft size={20} />
      </button>
      <button onClick={next} aria-label="Foto successiva" className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors">
        <ChevronRight size={20} />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Vai alla foto ${i + 1} di ${items.length}`}
            aria-current={i === current}
            className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-[#C69C6D] w-4' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function PhotoGallery() {
  const [items, setItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    base44.entities.GalleryItem.filter({ active: true }, 'sortOrder', 50).then(setItems).catch(() => {});
  }, []);

  const openLightbox = (item) => {
    const idx = items.findIndex(i => i.id === item.id);
    setLightboxIndex(idx);
  };
  const closeLightbox = () => setLightboxIndex(null);
  const prevItem = () => setLightboxIndex(i => (i - 1 + items.length) % items.length);
  const nextItem = () => setLightboxIndex(i => (i + 1) % items.length);

  const lightbox = lightboxIndex !== null ? items[lightboxIndex] : null;

  // Chiusura e navigazione da tastiera nella visualizzazione ingrandita
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextItem();
      if (e.key === 'ArrowLeft') prevItem();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, items.length]);

  if (!items.length) return null;

  const featured = items.find(i => i.featured);
  const rest = items.filter(i => !i.featured);

  return (
    <section className="py-24 px-5 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="font-body text-[#C69C6D] tracking-[0.4em] uppercase text-xs mb-3">I Nostri Spazi</p>
        <h2 className="font-display text-5xl text-white tracking-widest">Galleria</h2>
        <div className="w-16 h-px bg-[#C69C6D] mx-auto mt-5" />
      </div>

      {/* Mobile: carosello */}
      <div className="md:hidden">
        <Carousel items={items} onOpen={openLightbox} />
      </div>

      {/* Desktop */}
      <div className="hidden md:block space-y-3">
        {/* Immagine featured (se presente) */}
        {featured && (
          <div
            className="w-full h-[480px] overflow-hidden rounded-sm cursor-pointer group"
            onClick={() => openLightbox(featured)}
          >
            <GalleryMedia item={featured} className="group-hover:scale-105 transition-transform duration-700" />
          </div>
        )}

        {/* Griglia uniforme */}
        {rest.length > 0 && (
          <div className="grid grid-cols-4 gap-3">
            {rest.map(item => (
              <div
                key={item.id}
                className="h-52 overflow-hidden rounded-sm cursor-pointer group"
                onClick={() => openLightbox(item)}
              >
                <GalleryMedia item={item} className="group-hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galleria fotografica"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10 p-2" aria-label="Chiudi la galleria" onClick={closeLightbox}>
            <X size={28} />
          </button>
          {/* Prev */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-3 transition-colors z-10" aria-label="Foto precedente" onClick={e => { e.stopPropagation(); prevItem(); }}>
            <ChevronLeft size={24} />
          </button>
          {/* Next */}
          <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white rounded-full p-3 transition-colors z-10" aria-label="Foto successiva" onClick={e => { e.stopPropagation(); nextItem(); }}>
            <ChevronRight size={24} />
          </button>
          {/* Media */}
          {lightbox.type === 'video' ? (
            <video src={lightbox.url} controls autoPlay className="max-w-full max-h-[85vh]" onClick={e => e.stopPropagation()} />
          ) : (
            <img src={lightbox.url} alt={lightbox.caption || 'Ossidiana Restaurant, Galleria'} className="max-w-full max-h-[85vh] object-contain" onClick={e => e.stopPropagation()} />
          )}
          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm font-body">
            {lightboxIndex + 1} / {items.length}
          </div>
        </div>
      )}
    </section>
  );
}