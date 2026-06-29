import React, { useState } from 'react';
import { Image, Video, X, ChevronLeft, ChevronRight, Maximize2, HelpCircle } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryViewProps {
  gallery: GalleryItem[];
}

export default function GalleryView({ gallery }: GalleryViewProps) {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const filteredGallery = gallery.filter(item => {
    return categoryFilter === 'all' || item.category === categoryFilter;
  });

  const categories = ['all', 'labs', 'campus_life', 'events', 'sports', 'activities'];

  const openLightbox = (item: GalleryItem) => {
    const idx = filteredGallery.findIndex(g => g.id === item.id);
    if (idx !== -1) {
      setSelectedIdx(idx);
    }
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const handlePrev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + filteredGallery.length) % filteredGallery.length);
  };

  const handleNext = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % filteredGallery.length);
  };

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Campus Life</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Our Photo & Video Campus Gallery
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Take a visual tour through our advanced tech labs, dynamic student project events, graduation ceremonies, and futsal championships.
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-center overflow-x-auto">
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  categoryFilter === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {cat.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.length > 0 ? (
            filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-sm hover:shadow-md cursor-pointer relative group flex flex-col"
              >
                <div className="aspect-video relative overflow-hidden bg-slate-100">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg text-primary-500">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="absolute top-4 left-4 bg-primary-600/90 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">
                    {item.category.replace('_', ' ')}
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-white truncate max-w-[80%] font-display">
                    {item.title}
                  </span>
                  <div className="text-slate-400 shrink-0">
                    {item.type === 'video' ? <Video className="w-4 h-4" /> : <Image className="w-4 h-4" />}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 col-span-3">
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-500">No items available for this category filter.</p>
            </div>
          )}
        </div>

        {/* Dynamic Lightbox Overlay Popup Modal */}
        {selectedIdx !== null && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
            
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous controls */}
            <button
              onClick={handlePrev}
              className="absolute left-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all hidden sm:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox content */}
            <div className="max-w-4xl w-full max-h-[80vh] flex flex-col items-center gap-4 text-white">
              <img
                src={filteredGallery[selectedIdx].url}
                alt={filteredGallery[selectedIdx].title}
                className="max-h-[70vh] max-w-full object-contain rounded-2xl shadow-2xl"
              />
              <div className="text-center space-y-1">
                <p className="text-sm font-extrabold uppercase tracking-widest text-accent-500 font-display">
                  {filteredGallery[selectedIdx].category.replace('_', ' ')}
                </p>
                <h3 className="text-base sm:text-lg font-bold">
                  {filteredGallery[selectedIdx].title}
                </h3>
              </div>
            </div>

            {/* Next controls */}
            <button
              onClick={handleNext}
              className="absolute right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all hidden sm:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
}
