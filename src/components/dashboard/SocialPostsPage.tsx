import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, X, Save, Upload, ImageIcon } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { uid, fileToBase64 } from '../../hooks/usePortfolioStore';

export default function SocialPostsPage() {
  const { socialPosts, addSocialPost, removeSocialPost } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [platform, setPlatform] = useState<'Instagram' | 'Facebook'>('Instagram');
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return;
    setPreview(await fileToBase64(file));
  };

  const handleSubmit = () => {
    if (!preview || !title.trim()) return;
    addSocialPost({ id: uid(), title: title.trim(), description: description.trim(), category: platform, image: preview, platform, likes: '0', comments: '0', createdAt: Date.now() });
    setShowForm(false); setTitle(''); setDescription(''); setPreview(null);
  };

  const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-heading font-bold text-text-primary">Social Media Posts</h2><p className="text-xs text-text-muted mt-1">{socialPosts.length} posts</p></div>
        <button onClick={() => setShowForm(true)} className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg transition-all"><Plus className="w-4 h-4" /> New Post</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {socialPosts.map((post) => (
          <motion.div key={post.id} layout className="rounded-2xl bg-navy-800 border border-navy-600/30 overflow-hidden group">
            <div className="relative aspect-square">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
              <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold text-white ${post.platform === 'Instagram' ? 'bg-gradient-to-r from-purple-500/80 to-pink-500/80' : 'bg-gradient-to-r from-blue-600/80 to-blue-400/80'}`}>{post.platform}</span>
            </div>
            <div className="p-4 flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{post.title}</p>
                <p className="text-xs text-text-muted line-clamp-1">{post.description}</p>
              </div>
              <button onClick={() => { if (confirm(`Delete "${post.title}"?`)) removeSocialPost(post.id); }} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0"><Trash2 className="w-3 h-3" /></button>
            </div>
          </motion.div>
        ))}
        {socialPosts.length === 0 && <div className="col-span-full text-center py-16"><ImageIcon className="w-8 h-8 text-text-muted mx-auto mb-3" /><p className="text-text-muted">No posts yet. Create your first post!</p></div>}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-md rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-navy-600/30">
                <h3 className="text-lg font-heading font-bold text-text-primary">Create Post</h3>
                <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-text-primary"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-6 space-y-4">
                <div onClick={() => fileRef.current?.click()} className={`rounded-xl border-2 border-dashed cursor-pointer transition-all overflow-hidden ${preview ? 'border-green-500/50' : 'border-navy-600/50 hover:border-primary/40'}`}>
                  {preview ? <img src={preview} alt="Preview" className="w-full max-h-48 object-contain" /> : (
                    <div className="flex flex-col items-center justify-center py-10">
                      <Upload className="w-8 h-8 text-text-muted mb-2" />
                      <p className="text-sm text-text-muted">Click to upload image</p>
                    </div>
                  )}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
                </div>
                <div><label className="block text-xs text-text-muted mb-1">Title</label><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inp} placeholder="Post title" /></div>
                <div><label className="block text-xs text-text-muted mb-1">Description</label><textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className={inp + ' resize-none'} placeholder="Post description..." /></div>
                <div><label className="block text-xs text-text-muted mb-1">Platform</label>
                  <div className="flex gap-3">{(['Instagram', 'Facebook'] as const).map((p) => (
                    <button key={p} type="button" onClick={() => setPlatform(p)} className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${platform === p ? (p === 'Instagram' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' : 'bg-gradient-to-r from-blue-600 to-blue-400 text-white') : 'bg-navy-700/50 text-text-secondary border border-navy-600/50'}`}>{p}</button>
                  ))}</div>
                </div>
                <button onClick={handleSubmit} disabled={!preview || !title.trim()} className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-40"><Save className="w-4 h-4" /> Publish Post</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
