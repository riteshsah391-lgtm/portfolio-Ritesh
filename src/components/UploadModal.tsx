import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, ImagePlus, CheckCircle, AlertCircle } from 'lucide-react';
import { fileToBase64 } from '../hooks/usePortfolioStore';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (data: UploadData) => void;
  type: 'thumbnail' | 'social' | 'video';
}

export interface UploadData {
  title: string;
  description: string;
  category: string;
  image: string;
  platform?: 'Instagram' | 'Facebook';
  likes?: string;
  comments?: string;
  duration?: string;
  tools?: string;
}

const categoryOptions = {
  thumbnail: ['Thumbnail', 'Graphic Design', 'Banner', 'Logo', 'Poster'],
  social: ['Instagram', 'Facebook'],
  video: ['Color Grade', 'Editing', 'Production', 'Post-Production', 'Motion Graphics'],
};

const titleMap = {
  thumbnail: 'Upload Thumbnail / Graphic',
  social: 'Upload Social Media Post',
  video: 'Upload Video Edit',
};

export default function UploadModal({ isOpen, onClose, onUpload, type }: UploadModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categoryOptions[type][0]);
  const [platform, setPlatform] = useState<'Instagram' | 'Facebook'>('Instagram');
  const [likes, setLikes] = useState('');
  const [comments, setComments] = useState('');
  const [duration, setDuration] = useState('');
  const [tools, setTools] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const reset = useCallback(() => {
    setPreview(null);
    setTitle('');
    setDescription('');
    setCategory(categoryOptions[type][0]);
    setPlatform('Instagram');
    setLikes('');
    setComments('');
    setDuration('');
    setTools('');
    setStatus('idle');
    setErrorMsg('');
  }, [type]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload an image file (JPG, PNG, WEBP)');
      setStatus('error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File too large. Max 10MB allowed.');
      setStatus('error');
      return;
    }
    setStatus('idle');
    setErrorMsg('');
    const base64 = await fileToBase64(file);
    setPreview(base64);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview) {
      setErrorMsg('Please upload an image first.');
      setStatus('error');
      return;
    }
    if (!title.trim()) {
      setErrorMsg('Please enter a title.');
      setStatus('error');
      return;
    }

    onUpload({
      title: title.trim(),
      description: description.trim(),
      category: type === 'social' ? platform : category,
      image: preview,
      platform: type === 'social' ? platform : undefined,
      likes: likes || '0',
      comments: comments || '0',
      duration: duration || '0:00',
      tools: tools || '',
    });

    setStatus('success');
    setTimeout(() => {
      handleClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl shadow-primary/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-navy-600/50 bg-navy-800/95 backdrop-blur-sm rounded-t-2xl">
              <h3 className="text-xl font-heading font-bold text-text-primary flex items-center gap-2">
                <ImagePlus className="w-5 h-5 text-primary" />
                {titleMap[type]}
              </h3>
              <button
                onClick={handleClose}
                className="w-9 h-9 rounded-xl bg-navy-700/80 flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-red-500/20 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Success overlay */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-navy-800/95 rounded-2xl"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 10 }}
                >
                  <CheckCircle className="w-20 h-20 text-green-400 mb-4" />
                </motion.div>
                <p className="text-xl font-heading font-bold text-text-primary">Uploaded Successfully!</p>
                <p className="text-sm text-text-muted mt-1">Your work has been added to the portfolio.</p>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Drag & Drop Zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={onDrop}
                onClick={() => fileRef.current?.click()}
                className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden ${
                  dragActive
                    ? 'border-primary bg-primary/10 scale-[1.02]'
                    : preview
                    ? 'border-green-500/50 bg-green-500/5'
                    : 'border-navy-600/50 bg-navy-700/30 hover:border-primary/40 hover:bg-primary/5'
                }`}
              >
                {preview ? (
                  <div className="relative">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full max-h-64 object-contain rounded-xl"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-navy-900/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl">
                      <p className="text-sm font-medium text-white bg-primary/80 px-4 py-2 rounded-lg">Click to change image</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 px-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <Upload className="w-7 h-7 text-primary" />
                    </div>
                    <p className="text-base font-semibold text-text-primary mb-1">
                      Drag & drop your image here
                    </p>
                    <p className="text-sm text-text-muted mb-4">
                      or click to browse files
                    </p>
                    <p className="text-xs text-text-muted">
                      Supports: JPG, PNG, WEBP • Max 10MB
                    </p>
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={onFileChange}
                  className="hidden"
                />
              </div>

              {/* Error message */}
              {status === 'error' && errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <p className="text-sm text-red-300">{errorMsg}</p>
                </motion.div>
              )}

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Gaming Channel Thumbnail"
                  className="w-full px-4 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Briefly describe your work..."
                  className="w-full px-4 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              {/* Category / Platform */}
              {type === 'social' ? (
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Platform *</label>
                  <div className="flex gap-3">
                    {(['Instagram', 'Facebook'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPlatform(p)}
                        className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                          platform === p
                            ? p === 'Instagram'
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                              : 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg'
                            : 'bg-navy-700/50 text-text-secondary border border-navy-600/50 hover:border-primary/30'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all appearance-none"
                  >
                    {categoryOptions[type].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Social-specific: no likes/comments fields needed */}

              {/* Video-specific fields */}
              {type === 'video' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Duration</label>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g., 4:32"
                      className="w-full px-4 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Tools (comma separated)</label>
                    <input
                      type="text"
                      value={tools}
                      onChange={(e) => setTools(e.target.value)}
                      placeholder="e.g., Premiere Pro, After Effects, DaVinci"
                      className="w-full px-4 py-3 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white font-semibold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <Upload className="w-5 h-5" />
                Upload to Portfolio
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
