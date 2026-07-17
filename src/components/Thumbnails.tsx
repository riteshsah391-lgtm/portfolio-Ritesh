import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ExternalLink, X, ImageIcon, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { PortfolioItem } from '../hooks/usePortfolioStore';

const categories = ['All', 'Thumbnail', 'Graphic Design', 'Banner', 'Logo', 'Poster'];

export default function Thumbnails() {
  const { thumbnails: items } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const closeLightbox = useCallback(() => setSelectedImage(null), []);
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    if (selectedImage) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedImage, closeLightbox]);

  const filtered = activeCategory === 'All'
    ? items
    : items.filter((t) => t.category === activeCategory);

  const activeCategories = categories.filter(
    (c) => c === 'All' || items.some((i) => i.category === c)
  );

  return (
    <section id="thumbnails" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <ImageIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Thumbnail & <span className="gradient-text">Graphic Design</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            Designs that grab attention, drive clicks, and leave lasting impressions.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-3 mb-12"
        >
          {activeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-navy-700/50 text-text-secondary hover:text-text-primary hover:bg-navy-600/50 border border-navy-600/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group gradient-border overflow-hidden card-hover cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-video overflow-hidden rounded-t-[16px]">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/90 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-500">
                        <Eye className="w-5 h-5 text-white" />
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-500 delay-75">
                        <ExternalLink className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-medium text-primary-light mb-2 block">{item.category}</span>
                  <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-primary-light transition-colors">{item.title}</h3>
                  <p className="mt-2 text-sm text-text-muted line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-navy-700/50 flex items-center justify-center mb-4">
              <ImageIcon className="w-8 h-8 text-text-muted" />
            </div>
            <p className="text-lg font-heading font-bold text-text-secondary">Coming soon</p>
            <p className="text-sm text-text-muted mt-1">New designs will be added shortly.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-navy-900/95 backdrop-blur-xl flex flex-col" onClick={closeLightbox}>
            <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-navy-600/30" onClick={(e) => e.stopPropagation()}>
              <button onClick={closeLightbox} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-700/80 border border-navy-600/50 text-text-primary hover:bg-primary hover:border-primary transition-all duration-300 text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to Gallery
              </button>
              <button onClick={closeLightbox} className="w-10 h-10 rounded-xl bg-navy-700/80 border border-navy-600/50 flex items-center justify-center text-text-primary hover:bg-red-500 hover:border-red-500 transition-all duration-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto flex items-start justify-center p-4 sm:p-6" onClick={closeLightbox}>
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', damping: 25 }} className="w-full max-w-4xl my-auto" onClick={(e) => e.stopPropagation()}>
                <div className="gradient-border overflow-hidden">
                  <img src={selectedImage.image} alt={selectedImage.title} className="w-full rounded-t-[16px]" />
                  <div className="p-6">
                    <span className="text-xs font-medium text-primary-light mb-2 block">{selectedImage.category}</span>
                    <h3 className="text-2xl font-heading font-bold text-text-primary">{selectedImage.title}</h3>
                    <p className="mt-2 text-text-secondary">{selectedImage.description}</p>
                    <button onClick={closeLightbox} className="mt-6 px-6 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-secondary hover:text-text-primary hover:border-primary/50 transition-all text-sm font-medium flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back to Gallery
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
