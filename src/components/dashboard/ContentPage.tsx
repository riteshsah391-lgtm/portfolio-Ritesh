import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Upload, ImageIcon, Clapperboard } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { uid, fileToBase64 } from '../../hooks/usePortfolioStore';

export default function ContentPage({ type }: { type: 'thumbnails' | 'videos' }) {
  const store = useStore();
  const items = type === 'thumbnails' ? store.thumbnails : store.videos;
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [cat, setCat] = useState('');
  const [dur, setDur] = useState('');
  const [tools, setTools] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => { if (file.type.startsWith('image/')) setPreview(await fileToBase64(file)); };
  const handleAdd = () => {
    if (!preview || !title.trim()) return;
    if (type === 'thumbnails') store.addThumbnail({ id: uid(), title: title.trim(), description: desc.trim(), category: cat || 'Thumbnail', image: preview, createdAt: Date.now() });
    else store.addVideo({ id: uid(), title: title.trim(), description: desc.trim(), category: cat || 'Editing', image: preview, duration: dur || '0:00', tools: tools ? tools.split(',').map(t => t.trim()).filter(Boolean) : [], createdAt: Date.now() });
    setShowAdd(false); setTitle(''); setDesc(''); setCat(''); setDur(''); setTools(''); setPreview(null);
  };
  const handleRemove = (id: string) => { if (confirm('Delete?')) type === 'thumbnails' ? store.removeThumbnail(id) : store.removeVideo(id); };
  const Icon = type === 'thumbnails' ? ImageIcon : Clapperboard;
  const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-heading font-bold text-text-primary capitalize">{type}</h2><p className="text-xs text-text-muted mt-1">{items.length} items</p></div>
        <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg transition-all"><Plus className="w-4 h-4" /> Add</button>
      </div>

      {showAdd && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="rounded-2xl bg-navy-800 border border-navy-600/30 p-5 space-y-4">
          <div onClick={() => fileRef.current?.click()} className={`rounded-xl border-2 border-dashed cursor-pointer transition-all ${preview ? 'border-green-500/50' : 'border-navy-600/50 hover:border-primary/40'}`}>
            {preview ? <img src={preview} alt="" className="w-full max-h-40 object-contain rounded-xl" /> : <div className="flex flex-col items-center py-8"><Upload className="w-6 h-6 text-text-muted mb-2" /><p className="text-xs text-text-muted">Click to upload</p></div>}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs text-text-muted mb-1">Title</label><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inp} placeholder="Title" /></div>
            <div><label className="block text-xs text-text-muted mb-1">Category</label><input type="text" value={cat} onChange={(e) => setCat(e.target.value)} className={inp} placeholder="Category" /></div>
          </div>
          <div><label className="block text-xs text-text-muted mb-1">Description</label><textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2} className={inp + ' resize-none'} /></div>
          {type === 'videos' && <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs text-text-muted mb-1">Duration</label><input type="text" value={dur} onChange={(e) => setDur(e.target.value)} className={inp} placeholder="4:32" /></div>
            <div><label className="block text-xs text-text-muted mb-1">Tools (comma sep.)</label><input type="text" value={tools} onChange={(e) => setTools(e.target.value)} className={inp} placeholder="Premiere, AE" /></div>
          </div>}
          <button onClick={handleAdd} disabled={!preview || !title.trim()} className="px-4 py-2.5 bg-primary rounded-xl text-white text-sm font-semibold disabled:opacity-40 hover:shadow-lg transition-all">Upload</button>
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl bg-navy-800 border border-navy-600/30 overflow-hidden group">
            <div className="relative aspect-video"><img src={item.image} alt={item.title} className="w-full h-full object-cover" /></div>
            <div className="p-4 flex items-start justify-between gap-2">
              <div className="min-w-0"><p className="text-sm font-semibold text-text-primary truncate">{item.title}</p><p className="text-xs text-text-muted">{item.category}</p></div>
              <button onClick={() => handleRemove(item.id)} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0"><Trash2 className="w-3 h-3" /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="col-span-full text-center py-16"><Icon className="w-8 h-8 text-text-muted mx-auto mb-3" /><p className="text-text-muted">No items yet</p></div>}
      </div>
    </div>
  );
}
