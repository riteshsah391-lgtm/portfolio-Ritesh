import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings, X, ImageIcon, Send, Clapperboard, Trash2, Plus,
  ChevronRight, Database, HardDrive, Home, Briefcase, Save, RotateCcw,
  Mail, MessageCircle, Clock, User, DollarSign, ChevronDown, ChevronUp, CheckCheck,
  Lock, LogOut, KeyRound, ShieldCheck, AlertCircle, Eye, EyeOff
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { uid } from '../hooks/usePortfolioStore';
import UploadModal from './UploadModal';
import type { UploadData } from './UploadModal';

type Tab = 'site' | 'services' | 'contact' | 'messages' | 'thumbnails' | 'social' | 'videos';

// ── Password helpers ──
const PASSWORD_KEY = 'pixelcraft_admin_password';

function getStoredPassword(): string {
  return localStorage.getItem(PASSWORD_KEY) || 'admin123';
}

function setStoredPassword(pw: string) {
  localStorage.setItem(PASSWORD_KEY, pw);
}

export default function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('site');
  const [uploadType, setUploadType] = useState<'thumbnail' | 'social' | 'video' | null>(null);
  const [saved, setSaved] = useState(false);
  const [expandedMsg, setExpandedMsg] = useState<string | null>(null);

  // ── Auth state ──
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  // Change password
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [pwChangeError, setPwChangeError] = useState('');
  const [pwChangeSuccess, setPwChangeSuccess] = useState(false);

  const store = useStore();
  const { settings, updateSettings, updateStat, updateService, updateContact, resetSettings } = store;
  const thumbnails = { items: store.thumbnails, add: store.addThumbnail, remove: store.removeThumbnail };
  const social = { items: store.socialPosts, add: store.addSocialPost, remove: store.removeSocialPost };
  const videos = { items: store.videos, add: store.addVideo, remove: store.removeVideo };
  const msgs = { messages: store.messages, unreadCount: store.unreadCount, addMessage: store.addMessage, markRead: store.markRead, markAllRead: store.markAllRead, deleteMessage: store.deleteMessage, clearAll: store.clearMessages };

  // Local edit states for site settings
  const [studioName, setStudioName] = useState(settings.studioName);
  const [studioNameAccent, setStudioNameAccent] = useState(settings.studioNameAccent);
  const [tagline, setTagline] = useState(settings.studioTagline);
  const [heading1, setHeading1] = useState(settings.heroHeadingLine1);
  const [heading2, setHeading2] = useState(settings.heroHeadingLine2);
  const [subtitle, setSubtitle] = useState(settings.heroSubtitle);

  // ── Auth functions ──
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === getStoredPassword()) {
      setIsAuthenticated(true);
      setShowLogin(false);
      setPasswordInput('');
      setLoginError('');
      // Now open the panel
      setStudioName(settings.studioName);
      setStudioNameAccent(settings.studioNameAccent);
      setTagline(settings.studioTagline);
      setHeading1(settings.heroHeadingLine1);
      setHeading2(settings.heroHeadingLine2);
      setSubtitle(settings.heroSubtitle);
      setIsOpen(true);
    } else {
      setLoginError('Wrong password. Try again.');
      setPasswordInput('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsOpen(false);
    setShowChangePassword(false);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwChangeError('');
    setPwChangeSuccess(false);
    if (currentPw !== getStoredPassword()) {
      setPwChangeError('Current password is incorrect.');
      return;
    }
    if (newPw.length < 4) {
      setPwChangeError('New password must be at least 4 characters.');
      return;
    }
    if (newPw !== confirmPw) {
      setPwChangeError('New passwords do not match.');
      return;
    }
    setStoredPassword(newPw);
    setPwChangeSuccess(true);
    setCurrentPw('');
    setNewPw('');
    setConfirmPw('');
    setTimeout(() => { setPwChangeSuccess(false); setShowChangePassword(false); }, 2000);
  };

  const openPanel = () => {
    if (isAuthenticated) {
      setStudioName(settings.studioName);
      setStudioNameAccent(settings.studioNameAccent);
      setTagline(settings.studioTagline);
      setHeading1(settings.heroHeadingLine1);
      setHeading2(settings.heroHeadingLine2);
      setSubtitle(settings.heroSubtitle);
      setIsOpen(true);
    } else {
      setShowLogin(true);
      setPasswordInput('');
      setLoginError('');
    }
  };

  const showSaved = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const saveSiteSettings = () => {
    updateSettings({
      studioName: studioName.trim() || 'Pixel',
      studioNameAccent: studioNameAccent.trim() || 'Craft',
      studioTagline: tagline.trim(),
      heroHeadingLine1: heading1.trim(),
      heroHeadingLine2: heading2.trim(),
      heroSubtitle: subtitle.trim(),
    });
    showSaved();
  };

  const handleThumbnailUpload = (data: UploadData) => {
    thumbnails.add({ id: uid(), title: data.title, description: data.description, category: data.category, image: data.image, createdAt: Date.now() });
  };
  const handleSocialUpload = (data: UploadData) => {
    social.add({ id: uid(), title: data.title, description: data.description, category: data.platform || 'Instagram', image: data.image, platform: data.platform || 'Instagram', likes: '0', comments: '0', createdAt: Date.now() });
  };
  const handleVideoUpload = (data: UploadData) => {
    videos.add({ id: uid(), title: data.title, description: data.description, category: data.category, image: data.image, duration: data.duration || '0:00', tools: data.tools ? data.tools.split(',').map((t) => t.trim()).filter(Boolean) : [], createdAt: Date.now() });
  };

  const clearAll = () => {
    if (confirm('⚠️ This will remove ALL content, messages, and settings. Are you sure?')) {
      localStorage.removeItem('pixelcraft_thumbnails');
      localStorage.removeItem('pixelcraft_social');
      localStorage.removeItem('pixelcraft_videos');
      localStorage.removeItem('pixelcraft_settings');
      localStorage.removeItem('pixelcraft_messages');
      window.location.reload();
    }
  };

  const tabs: { key: Tab; label: string; icon: typeof Home; count?: number; badge?: number }[] = [
    { key: 'site', label: 'Site', icon: Home },
    { key: 'services', label: 'Services', icon: Briefcase },
    { key: 'contact', label: 'Contact', icon: Mail },
    { key: 'messages', label: 'Inbox', icon: MessageCircle, badge: msgs.unreadCount },
    { key: 'thumbnails', label: 'Thumbs', icon: ImageIcon, count: thumbnails.items.length },
    { key: 'social', label: 'Social', icon: Send, count: social.items.length },
    { key: 'videos', label: 'Videos', icon: Clapperboard, count: videos.items.length },
  ];

  const inputClass = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";
  const labelClass = "block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider";

  const formatDate = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Floating Admin Button with notification badge */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={openPanel}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-2xl bg-gradient-to-r from-primary to-accent text-white shadow-2xl shadow-primary/40 flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
      >
        {isAuthenticated ? (
          <Settings className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
        ) : (
          <Lock className="w-5 h-5" />
        )}
        {msgs.unreadCount > 0 && isAuthenticated && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
            {msgs.unreadCount}
          </span>
        )}
      </motion.button>

      {/* ═══════ LOGIN MODAL ═══════ */}
      <AnimatePresence>
        {showLogin && !isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4"
            onClick={() => setShowLogin(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-sm rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl shadow-primary/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Login header */}
              <div className="p-6 pb-0 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 glow-blue">
                  <ShieldCheck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-primary">Admin Access</h3>
                <p className="text-sm text-text-muted mt-1">Enter password to access the admin panel</p>
              </div>

              {/* Login form */}
              <form onSubmit={handleLogin} className="p-6 space-y-4">
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={(e) => { setPasswordInput(e.target.value); setLoginError(''); }}
                    placeholder="Enter admin password"
                    autoFocus
                    className="w-full px-4 py-3.5 pr-12 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <p className="text-xs text-red-300">{loginError}</p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  className="w-full px-4 py-3.5 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  Unlock Admin Panel
                </button>

                <div className="text-center">
                  <button type="button" onClick={() => setShowLogin(false)} className="text-xs text-text-muted hover:text-text-secondary transition-colors">
                    Cancel
                  </button>
                </div>

                <p className="text-[10px] text-text-muted text-center">
                  Default password: <span className="text-primary-light font-mono">admin123</span><br/>
                  Change it in Admin → Site tab after logging in
                </p>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ ADMIN PANEL ═══════ */}
      <AnimatePresence>
        {isOpen && isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-stretch justify-end bg-navy-900/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl bg-navy-800 border-l border-navy-600/50 shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with logout */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-navy-600/50 shrink-0">
                <div>
                  <h2 className="text-lg font-heading font-bold text-text-primary flex items-center gap-2">
                    <Database className="w-5 h-5 text-primary" />
                    Admin Panel
                  </h2>
                  <p className="text-xs text-text-muted mt-0.5">Manage site content & settings</p>
                </div>
                <div className="flex items-center gap-2">
                  {saved && (
                    <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="text-xs text-green-400 font-medium">✓ Saved!</motion.span>
                  )}
                  <button
                    onClick={handleLogout}
                    title="Logout & Lock"
                    className="w-9 h-9 rounded-xl bg-navy-700/80 flex items-center justify-center text-text-muted hover:text-orange-400 hover:bg-orange-500/10 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                  <button onClick={() => setIsOpen(false)} className="w-9 h-9 rounded-xl bg-navy-700/80 flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-red-500/20 transition-all">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-navy-600/50 shrink-0 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex-1 min-w-0 py-2.5 px-1 text-[10px] sm:text-xs font-medium transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1 relative ${
                      activeTab === tab.key ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-text-muted hover:text-text-secondary'
                    }`}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className={`w-4 h-4 text-[9px] rounded-full flex items-center justify-center ${activeTab === tab.key ? 'bg-primary text-white' : 'bg-navy-700 text-text-muted'}`}>{tab.count}</span>
                    )}
                    {(tab.badge ?? 0) > 0 && (
                      <span className="absolute -top-0.5 right-1 sm:relative sm:top-0 sm:right-0 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">{tab.badge}</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto">

                {/* ═══════ SITE SETTINGS ═══════ */}
                {activeTab === 'site' && (
                  <div className="p-6 space-y-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-heading font-bold text-text-primary">Site Settings</h3>
                      <button onClick={() => { resetSettings(); window.location.reload(); }} className="text-xs text-text-muted hover:text-red-400 flex items-center gap-1 transition-colors">
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    </div>
                    {/* Studio Name - Two Parts */}
                    <div>
                      <label className={labelClass}>Logo / Brand Name</label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <input type="text" value={studioName} onChange={(e) => setStudioName(e.target.value)} placeholder="Pixel" className={inputClass} />
                          <p className="text-[10px] text-text-muted mt-1">White text</p>
                        </div>
                        <div>
                          <input type="text" value={studioNameAccent} onChange={(e) => setStudioNameAccent(e.target.value)} placeholder="Craft" className={inputClass} />
                          <p className="text-[10px] text-text-muted mt-1">Blue gradient text</p>
                        </div>
                      </div>
                      {/* Live preview */}
                      <div className="mt-3 px-4 py-3 rounded-xl bg-navy-900/50 border border-navy-600/30 flex items-center gap-2">
                        <span className="text-xs text-text-muted mr-2">Preview:</span>
                        <span className="text-lg font-heading font-extrabold tracking-tight">
                          <span className="text-text-primary">{studioName || 'Pixel'}</span>
                          <span className="gradient-text">{studioNameAccent || 'Craft'}</span>
                        </span>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Hero Badge / Tagline</label>
                      <input type="text" value={tagline} onChange={(e) => setTagline(e.target.value)} className={inputClass} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>Heading Line 1</label>
                        <input type="text" value={heading1} onChange={(e) => setHeading1(e.target.value)} className={inputClass} />
                      </div>
                      <div>
                        <label className={labelClass}>Heading Line 2</label>
                        <input type="text" value={heading2} onChange={(e) => setHeading2(e.target.value)} className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Hero Subtitle</label>
                      <textarea value={subtitle} onChange={(e) => setSubtitle(e.target.value)} rows={3} className={inputClass + ' resize-none'} />
                    </div>
                    <div>
                      <label className={labelClass}>Homepage Stats</label>
                      <div className="space-y-3 mt-2">
                        {settings.stats.map((stat, i) => (
                          <div key={i} className="flex gap-3">
                            <input type="text" value={stat.value} onChange={(e) => updateStat(i, { ...stat, value: e.target.value })} className={inputClass + ' w-24 shrink-0 text-center font-bold'} />
                            <input type="text" value={stat.label} onChange={(e) => updateStat(i, { ...stat, label: e.target.value })} className={inputClass + ' flex-1'} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <button onClick={saveSiteSettings} className="w-full px-4 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all hover:scale-[1.02]">
                      <Save className="w-4 h-4" /> Save Site Settings
                    </button>

                    {/* ── Change Password Section ── */}
                    <div className="border-t border-navy-600/30 pt-5 mt-2">
                      <button
                        onClick={() => setShowChangePassword(!showChangePassword)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-navy-700/30 border border-navy-600/30 hover:border-navy-600/60 transition-all text-sm"
                      >
                        <span className="flex items-center gap-2 text-text-secondary font-medium">
                          <KeyRound className="w-4 h-4 text-primary" />
                          Change Admin Password
                        </span>
                        {showChangePassword ? <ChevronUp className="w-4 h-4 text-text-muted" /> : <ChevronDown className="w-4 h-4 text-text-muted" />}
                      </button>

                      <AnimatePresence>
                        {showChangePassword && (
                          <motion.form
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onSubmit={handleChangePassword}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 space-y-3">
                              <div>
                                <label className={labelClass}>Current Password</label>
                                <input type="password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} placeholder="Enter current password" className={inputClass} required />
                              </div>
                              <div>
                                <label className={labelClass}>New Password</label>
                                <input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} placeholder="Min 4 characters" className={inputClass} required />
                              </div>
                              <div>
                                <label className={labelClass}>Confirm New Password</label>
                                <input type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} placeholder="Re-enter new password" className={inputClass} required />
                              </div>

                              {pwChangeError && (
                                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
                                  <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                                  <p className="text-xs text-red-300">{pwChangeError}</p>
                                </div>
                              )}

                              {pwChangeSuccess && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                                  <ShieldCheck className="w-3.5 h-3.5 text-green-400 shrink-0" />
                                  <p className="text-xs text-green-300">Password changed successfully!</p>
                                </motion.div>
                              )}

                              <button type="submit" className="w-full px-4 py-2.5 bg-navy-700/50 border border-navy-600/50 rounded-xl text-text-primary text-sm font-medium flex items-center justify-center gap-2 hover:border-primary/30 hover:bg-primary/10 transition-all">
                                <Lock className="w-4 h-4" />
                                Update Password
                              </button>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                {/* ═══════ SERVICES ═══════ */}
                {activeTab === 'services' && (
                  <div className="p-6 space-y-4">
                    <h3 className="text-sm font-heading font-bold text-text-primary mb-2">Edit Services</h3>
                    {settings.services.map((svc) => (
                      <div key={svc.id} className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${svc.color} shrink-0`} />
                          <input type="text" value={svc.title} onChange={(e) => updateService(svc.id, { title: e.target.value })} className={inputClass + ' font-bold'} />
                        </div>
                        <div>
                          <label className={labelClass}>Description</label>
                          <textarea value={svc.description} onChange={(e) => updateService(svc.id, { description: e.target.value })} rows={2} className={inputClass + ' resize-none'} />
                        </div>
                        <div>
                          <label className={labelClass}>Features (comma separated)</label>
                          <input type="text" value={svc.features.join(', ')} onChange={(e) => updateService(svc.id, { features: e.target.value.split(',').map((f) => f.trim()).filter(Boolean) })} className={inputClass} />
                        </div>
                      </div>
                    ))}
                    <p className="text-[10px] text-text-muted text-center pt-2">Changes save automatically</p>
                  </div>
                )}

                {/* ═══════ CONTACT SETTINGS ═══════ */}
                {activeTab === 'contact' && (
                  <div className="p-6 space-y-5">
                    <h3 className="text-sm font-heading font-bold text-text-primary mb-2">Contact Page Settings</h3>

                    <div>
                      <label className={labelClass}>Page Heading</label>
                      <input type="text" value={settings.contact.contactHeading} onChange={(e) => updateContact({ contactHeading: e.target.value })} placeholder="Let's Work Together" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Page Subtitle</label>
                      <textarea value={settings.contact.contactSubtitle} onChange={(e) => updateContact({ contactSubtitle: e.target.value })} rows={2} className={inputClass + ' resize-none'} />
                    </div>

                    <div className="border-t border-navy-600/30 pt-4">
                      <p className="text-xs font-heading font-bold text-text-primary mb-3">Contact Info Cards</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {/* Email */}
                      <div className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                          <Mail className="w-4 h-4 text-primary" /> Email
                        </div>
                        <input type="text" value={settings.contact.email} onChange={(e) => updateContact({ email: e.target.value })} placeholder="hello@example.com" className={inputClass} />
                        <input type="text" value={settings.contact.emailSubtitle} onChange={(e) => updateContact({ emailSubtitle: e.target.value })} placeholder="Drop me a line anytime" className={inputClass} />
                      </div>

                      {/* Phone */}
                      <div className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                          <Mail className="w-4 h-4 text-primary" /> Phone
                        </div>
                        <input type="text" value={settings.contact.phone} onChange={(e) => updateContact({ phone: e.target.value })} placeholder="+1 (555) 123-4567" className={inputClass} />
                        <input type="text" value={settings.contact.phoneSubtitle} onChange={(e) => updateContact({ phoneSubtitle: e.target.value })} placeholder="Mon-Fri from 9am to 6pm" className={inputClass} />
                      </div>

                      {/* Location */}
                      <div className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                          <Mail className="w-4 h-4 text-primary" /> Location
                        </div>
                        <input type="text" value={settings.contact.location} onChange={(e) => updateContact({ location: e.target.value })} placeholder="Remote Worldwide" className={inputClass} />
                        <input type="text" value={settings.contact.locationSubtitle} onChange={(e) => updateContact({ locationSubtitle: e.target.value })} placeholder="Working across all timezones" className={inputClass} />
                      </div>

                      {/* Response Time */}
                      <div className="rounded-xl bg-navy-700/30 border border-navy-600/30 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                          <Clock className="w-4 h-4 text-primary" /> Response Time
                        </div>
                        <input type="text" value={settings.contact.responseTime} onChange={(e) => updateContact({ responseTime: e.target.value })} placeholder="Within 24 Hours" className={inputClass} />
                        <input type="text" value={settings.contact.responseSubtitle} onChange={(e) => updateContact({ responseSubtitle: e.target.value })} placeholder="Quick turnaround guaranteed" className={inputClass} />
                      </div>
                    </div>

                    <p className="text-[10px] text-text-muted text-center pt-2">All contact changes save automatically</p>
                  </div>
                )}

                {/* ═══════ MESSAGES INBOX ═══════ */}
                {activeTab === 'messages' && (
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-heading font-bold text-text-primary">
                        Client Messages
                        {msgs.unreadCount > 0 && (
                          <span className="ml-2 px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">{msgs.unreadCount} new</span>
                        )}
                      </h3>
                      <div className="flex gap-2">
                        {msgs.unreadCount > 0 && (
                          <button onClick={msgs.markAllRead} className="text-xs text-primary hover:text-primary-light flex items-center gap-1 transition-colors">
                            <CheckCheck className="w-3 h-3" /> Mark all read
                          </button>
                        )}
                        {msgs.messages.length > 0 && (
                          <button onClick={() => { if (confirm('Delete all messages?')) msgs.clearAll(); }} className="text-xs text-text-muted hover:text-red-400 flex items-center gap-1 transition-colors">
                            <Trash2 className="w-3 h-3" /> Clear
                          </button>
                        )}
                      </div>
                    </div>

                    {msgs.messages.length === 0 ? (
                      <div className="text-center py-16">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-navy-700/50 flex items-center justify-center mb-4">
                          <MessageCircle className="w-7 h-7 text-text-muted" />
                        </div>
                        <p className="text-sm font-semibold text-text-secondary">No messages yet</p>
                        <p className="text-xs text-text-muted mt-1">When clients send you a message through the contact form, it will appear here.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {msgs.messages.map((msg) => (
                          <motion.div
                            key={msg.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-xl border transition-all ${
                              msg.read
                                ? 'bg-navy-700/20 border-navy-600/20'
                                : 'bg-primary/5 border-primary/20'
                            }`}
                          >
                            {/* Message header - always visible */}
                            <button
                              onClick={() => {
                                setExpandedMsg(expandedMsg === msg.id ? null : msg.id);
                                if (!msg.read) msgs.markRead(msg.id);
                              }}
                              className="w-full p-4 flex items-start gap-3 text-left"
                            >
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${msg.read ? 'bg-navy-700/50' : 'bg-primary/20'}`}>
                                <User className={`w-4 h-4 ${msg.read ? 'text-text-muted' : 'text-primary'}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className={`text-sm font-semibold truncate ${msg.read ? 'text-text-secondary' : 'text-text-primary'}`}>{msg.name}</p>
                                  {!msg.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                                </div>
                                <p className="text-xs text-text-muted truncate">{msg.email}</p>
                                <p className="text-xs text-text-muted mt-1 line-clamp-1">{msg.details}</p>
                              </div>
                              <div className="flex flex-col items-end gap-1 shrink-0">
                                <span className="text-[10px] text-text-muted whitespace-nowrap">{formatDate(msg.createdAt)}</span>
                                {expandedMsg === msg.id ? <ChevronUp className="w-3 h-3 text-text-muted" /> : <ChevronDown className="w-3 h-3 text-text-muted" />}
                              </div>
                            </button>

                            {/* Expanded message details */}
                            <AnimatePresence>
                              {expandedMsg === msg.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-4 pb-4 space-y-3 border-t border-navy-600/20 pt-3">
                                    {/* Info grid */}
                                    <div className="grid grid-cols-2 gap-3">
                                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30">
                                        <User className="w-3.5 h-3.5 text-primary" />
                                        <div>
                                          <p className="text-[10px] text-text-muted uppercase">Name</p>
                                          <p className="text-xs font-semibold text-text-primary">{msg.name}</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30">
                                        <Mail className="w-3.5 h-3.5 text-primary" />
                                        <div>
                                          <p className="text-[10px] text-text-muted uppercase">Email</p>
                                          <p className="text-xs font-semibold text-text-primary truncate">{msg.email}</p>
                                        </div>
                                      </div>
                                      {msg.service && (
                                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30">
                                          <Briefcase className="w-3.5 h-3.5 text-primary" />
                                          <div>
                                            <p className="text-[10px] text-text-muted uppercase">Service</p>
                                            <p className="text-xs font-semibold text-text-primary">{msg.service}</p>
                                          </div>
                                        </div>
                                      )}
                                      {msg.budget && (
                                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30">
                                          <DollarSign className="w-3.5 h-3.5 text-primary" />
                                          <div>
                                            <p className="text-[10px] text-text-muted uppercase">Budget</p>
                                            <p className="text-xs font-semibold text-text-primary">{msg.budget}</p>
                                          </div>
                                        </div>
                                      )}
                                    </div>

                                    {/* Message body */}
                                    <div>
                                      <p className="text-[10px] text-text-muted uppercase mb-1">Project Details</p>
                                      <div className="px-3 py-3 rounded-lg bg-navy-700/30 text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">
                                        {msg.details}
                                      </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 pt-1">
                                      <a
                                        href={`mailto:${msg.email}?subject=Re: ${msg.service || 'Your project inquiry'}&body=Hi ${msg.name},%0D%0A%0D%0AThank you for reaching out!%0D%0A%0D%0A`}
                                        className="flex-1 px-3 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary/20 transition-all"
                                      >
                                        <Mail className="w-3 h-3" /> Reply via Email
                                      </a>
                                      <button
                                        onClick={() => { if (confirm('Delete this message?')) { msgs.deleteMessage(msg.id); setExpandedMsg(null); } }}
                                        className="px-3 py-2 bg-navy-700/50 border border-navy-600/50 rounded-lg text-text-muted text-xs font-medium flex items-center gap-1.5 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all"
                                      >
                                        <Trash2 className="w-3 h-3" /> Delete
                                      </button>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ═══════ CONTENT TABS ═══════ */}
                {(activeTab === 'thumbnails' || activeTab === 'social' || activeTab === 'videos') && (
                  <div>
                    <div className="flex gap-3 px-6 py-4 border-b border-navy-600/30">
                      <button
                        onClick={() => setUploadType(activeTab === 'thumbnails' ? 'thumbnail' : activeTab === 'social' ? 'social' : 'video')}
                        className="flex-1 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/20 transition-all hover:scale-[1.02]"
                      >
                        <Plus className="w-4 h-4" /> Add New
                      </button>
                      <button onClick={clearAll} className="px-4 py-2.5 bg-navy-700/50 border border-navy-600/50 rounded-xl text-text-muted text-sm font-medium flex items-center gap-2 hover:border-red-500/30 hover:text-red-400 hover:bg-red-500/10 transition-all">
                        <HardDrive className="w-4 h-4" /> Reset
                      </button>
                    </div>
                    <div className="px-6 py-4 space-y-3">
                      {(() => {
                        const currentItems = activeTab === 'thumbnails' ? thumbnails.items : activeTab === 'social' ? social.items : videos.items;
                        const currentRemove = activeTab === 'thumbnails' ? thumbnails.remove : activeTab === 'social' ? social.remove : videos.remove;
                        if (currentItems.length === 0) return <div className="text-center py-16"><p className="text-text-muted">No items yet. Click "Add New".</p></div>;
                        return currentItems.map((item) => (
                          <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 p-3 rounded-xl bg-navy-700/30 border border-navy-600/30 hover:border-navy-600/60 transition-all group">
                            <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-navy-600"><img src={item.image} alt={item.title} className="w-full h-full object-cover" /></div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-text-primary truncate">{item.title}</p>
                              <p className="text-xs text-text-muted truncate">{item.category}</p>
                            </div>
                            <button onClick={() => { if (confirm(`Delete "${item.title}"?`)) currentRemove(item.id); }} className="w-8 h-8 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <ChevronRight className="w-4 h-4 text-text-muted" />
                          </motion.div>
                        ));
                      })()}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-3 border-t border-navy-600/30 bg-navy-800/50 text-xs text-text-muted flex items-center justify-between shrink-0">
                <span>💡 Data stored in browser localStorage</span>
                <span>{msgs.messages.length} messages • {thumbnails.items.length + social.items.length + videos.items.length} items</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload modals */}
      {uploadType === 'thumbnail' && <UploadModal isOpen={true} onClose={() => setUploadType(null)} onUpload={handleThumbnailUpload} type="thumbnail" />}
      {uploadType === 'social' && <UploadModal isOpen={true} onClose={() => setUploadType(null)} onUpload={handleSocialUpload} type="social" />}
      {uploadType === 'video' && <UploadModal isOpen={true} onClose={() => setUploadType(null)} onUpload={handleVideoUpload} type="video" />}
    </>
  );
}
