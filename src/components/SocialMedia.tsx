import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, Send, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { SocialPost } from '../hooks/usePortfolioStore';

const platforms = ['All', 'Instagram', 'Facebook'];

export default function SocialMedia() {
  const { socialPosts: items, settings } = useStore();
  const [activePlatform, setActivePlatform] = useState('All');
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);

  const closeLightbox = useCallback(() => setSelectedPost(null), []);
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    if (selectedPost) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedPost, closeLightbox]);

  const filtered = activePlatform === 'All'
    ? items
    : items.filter((p) => p.platform === activePlatform);

  return (
    <section id="social" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] bg-accent/3 rounded-full blur-[150px]" />
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Send className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">Social Media</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Facebook & <span className="gradient-text">Instagram Posts</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            Scroll-stopping social media content that drives engagement and grows your following.
          </p>
        </motion.div>

        {/* Platform filters */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {platforms.map((plat) => (
            <button
              key={plat}
              onClick={() => setActivePlatform(plat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activePlatform === plat
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-navy-700/50 text-text-secondary hover:text-text-primary hover:bg-navy-600/50 border border-navy-600/50'
              }`}
            >
              {plat}
            </button>
          ))}
        </motion.div>

        {/* Posts grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div key={post.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="group gradient-border overflow-hidden card-hover cursor-pointer" onClick={() => setSelectedPost(post)}>
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm ${
                      post.platform === 'Instagram' ? 'bg-gradient-to-r from-purple-500/80 to-pink-500/80' : 'bg-gradient-to-r from-blue-600/80 to-blue-400/80'
                    }`}>{post.platform}</span>
                  </div>
                  <div className="aspect-square overflow-hidden rounded-t-[16px]">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 rounded-t-[16px]">
                    <div className="flex items-center justify-center w-full">
                      <div className="w-14 h-14 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-500">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-primary-light transition-colors">{post.title}</h3>
                  <p className="mt-2 text-sm text-text-muted line-clamp-2">{post.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto rounded-2xl bg-navy-700/50 flex items-center justify-center mb-4">
              <Send className="w-8 h-8 text-text-muted" />
            </div>
            <p className="text-lg font-heading font-bold text-text-secondary">Coming soon</p>
            <p className="text-sm text-text-muted mt-1">New posts will be added shortly.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-navy-900/95 backdrop-blur-xl flex flex-col" onClick={closeLightbox}>
            <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-4 border-b border-navy-600/30" onClick={(e) => e.stopPropagation()}>
              <button onClick={closeLightbox} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-700/80 border border-navy-600/50 text-text-primary hover:bg-primary hover:border-primary transition-all duration-300 text-sm font-medium">
                <ArrowLeft className="w-4 h-4" /> Back to Posts
              </button>
              <button onClick={closeLightbox} className="w-10 h-10 rounded-xl bg-navy-700/80 border border-navy-600/50 flex items-center justify-center text-text-primary hover:bg-red-500 hover:border-red-500 transition-all duration-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto flex items-start justify-center p-4 sm:p-6" onClick={closeLightbox}>
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} transition={{ type: 'spring', damping: 25 }} className="w-full max-w-lg my-auto" onClick={(e) => e.stopPropagation()}>
                <div className="gradient-border overflow-hidden">
                  <div className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{settings.studioName[0]}{settings.studioNameAccent[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{settings.studioName}{settings.studioNameAccent} Studio</p>
                      <p className="text-xs text-text-muted">{selectedPost.platform} • Design</p>
                    </div>
                  </div>
                  <img src={selectedPost.image} alt={selectedPost.title} className="w-full" />
                  <div className="p-5">
                    <h3 className="text-lg font-heading font-bold text-text-primary">{selectedPost.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{selectedPost.description}</p>
                    <button onClick={closeLightbox} className="mt-5 px-6 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-secondary hover:text-text-primary hover:border-primary/50 transition-all text-sm font-medium flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back to Posts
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
