import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock, X, Clapperboard, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { VideoItem } from '../hooks/usePortfolioStore';

const categories = ['All', 'Color Grade', 'Editing', 'Production', 'Post-Production', 'Motion Graphics'];

export default function VideoEditing() {
  const { videos: items } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const closeLightbox = useCallback(() => setSelectedVideo(null), []);
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    if (selectedVideo) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedVideo, closeLightbox]);

  const filtered = activeCategory === 'All' ? items : items.filter((v) => v.category === activeCategory);
  const activeCategories = categories.filter((c) => c === 'All' || items.some((i) => i.category === c));

  return (
    <section id="video" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Clapperboard className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">Video Production</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Video <span className="gradient-text">Editing</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            Cinematic edits with seamless transitions, professional color grading, and immersive sound design.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {activeCategories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-navy-700/50 text-text-secondary hover:text-text-primary hover:bg-navy-600/50 border border-navy-600/50'}`}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Video grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((video) => (
              <motion.div key={video.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="group gradient-border overflow-hidden card-hover cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <div className="relative aspect-video overflow-hidden rounded-t-[16px]">
                  <img src={video.image} alt={video.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-navy-900/30 group-hover:bg-navy-900/50 transition-colors duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center transform scale-90 group-hover:scale-110 transition-all duration-500 glow-blue">
                      <Play className="w-7 h-7 text-white fill-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-navy-900/80 backdrop-blur-sm flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-primary-light" />
                    <span className="text-xs font-medium text-text-primary">{video.duration}</span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-primary/80 backdrop-blur-sm">{video.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-primary-light transition-colors">{video.title}</h3>
                  <p className="mt-2 text-sm text-text-muted line-clamp-2">{video.description}</p>
                  {video.tools.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {video.tools.map((tool) => (
                        <span key={tool} className="px-2.5 py-1 text-xs rounded-md bg-primary/10 text-primary-light border border-primary/20">{tool}</span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-navy-700/50 flex items-center justify-center mb-4">
              <Clapperboard className="w-8 h-8 text-text-muted" />
            </div>
            <p className="text-lg font-heading font-bold text-text-secondary">Coming soon</p>
            <p className="text-sm text-text-muted mt-1">New video edits will be added shortly.</p>
          </div>
        )}


      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-navy-900/95 backdrop-blur-xl flex flex-col" onClick={closeLightbox}>
            <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-navy-600/30" onClick={(e) => e.stopPropagation()}>
              <button onClick={closeLightbox} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-700/80 border border-navy-600/50 text-text-primary hover:bg-primary hover:border-primary transition-all duration-300 text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to Videos
              </button>
              <button onClick={closeLightbox} className="w-10 h-10 rounded-xl bg-navy-700/80 border border-navy-600/50 flex items-center justify-center text-text-primary hover:bg-red-500 hover:border-red-500 transition-all duration-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto flex items-start justify-center p-4 sm:p-6" onClick={closeLightbox}>
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', damping: 25 }} className="w-full max-w-4xl my-auto" onClick={(e) => e.stopPropagation()}>
                <div className="gradient-border overflow-hidden">
                  <div className="relative aspect-video">
                    <img src={selectedVideo.image} alt={selectedVideo.title} className="w-full h-full object-cover rounded-t-[16px]" />
                    <div className="absolute inset-0 bg-navy-900/40 flex items-center justify-center rounded-t-[16px]">
                      <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center glow-blue-strong cursor-pointer hover:scale-110 transition-transform">
                        <Play className="w-10 h-10 text-white fill-white ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-primary">{selectedVideo.category}</span>
                      <span className="flex items-center gap-1 text-xs text-text-muted"><Clock className="w-3 h-3" /> {selectedVideo.duration}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-text-primary">{selectedVideo.title}</h3>
                    <p className="mt-2 text-text-secondary">{selectedVideo.description}</p>
                    {selectedVideo.tools.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {selectedVideo.tools.map((tool) => (
                          <span key={tool} className="px-3 py-1.5 text-sm rounded-lg bg-primary/10 text-primary-light border border-primary/20">{tool}</span>
                        ))}
                      </div>
                    )}
                    <button onClick={closeLightbox} className="mt-6 px-6 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-secondary hover:text-text-primary hover:border-primary/50 transition-all text-sm font-medium flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back to Videos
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
