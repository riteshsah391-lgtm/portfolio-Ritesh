import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type {
  PortfolioItem, SocialPost, VideoItem, SiteSettings, SiteStat,
  ServiceItem, ContactInfo, Message,
} from '../hooks/usePortfolioStore';
import { uid } from '../hooks/usePortfolioStore';
import {
  defaultThumbnails, defaultSocial, defaultVideos, defaultSettings,
} from '../hooks/usePortfolioStore';

// ── Storage helpers ──
const KEYS = {
  thumbnails: 'pixelcraft_thumbnails', social: 'pixelcraft_social',
  videos: 'pixelcraft_videos', settings: 'pixelcraft_settings',
  messages: 'pixelcraft_messages', orders: 'pixelcraft_orders',
  clients: 'pixelcraft_clients',
};
function load<T>(key: string, fallback: T): T {
  try { const r = localStorage.getItem(key); if (r) return JSON.parse(r); } catch {/* */}
  return fallback;
}
function save(key: string, data: unknown) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {/* */}
}

// ── Order & Client types ──
export interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  service: string;
  category: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  paymentStatus: 'Unverified' | 'Verified';
  deadline: string;
  assignedTo: string;
  details: string;
  budget: string;
  paymentMethod: string;
  transactionId: string;
  paymentScreenshot: string;
  fileAttachment: string;
  fileName: string;
  policyAccepted: boolean;
  createdAt: number;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
  totalOrders: number;
  createdAt: number;
}

const defaultOrders: Order[] = [
  { id: 'ord-1', clientName: 'Alex Rivera', clientEmail: 'alex@example.com', clientPhone: '+1 555-0101', service: 'YouTube Thumbnails', category: 'Thumbnail Design', status: 'In Progress', paymentStatus: 'Verified', deadline: '2026-02-15', assignedTo: 'admin', details: 'Need 5 gaming thumbnails for YouTube channel', budget: '$250', paymentMethod: 'QR Code', transactionId: 'TXN12345678', paymentScreenshot: '', fileAttachment: '', fileName: '', policyAccepted: true, createdAt: Date.now() - 86400000 },
  { id: 'ord-2', clientName: 'Sarah Mitchell', clientEmail: 'sarah@example.com', clientPhone: '+1 555-0202', service: 'Instagram Posts', category: 'Social Media Design', status: 'Pending', paymentStatus: 'Unverified', deadline: '2026-02-20', assignedTo: '', details: 'Monthly social media pack - 12 posts', budget: '$400', paymentMethod: 'QR Code', transactionId: 'TXN87654321', paymentScreenshot: '', fileAttachment: '', fileName: '', policyAccepted: true, createdAt: Date.now() - 172800000 },
  { id: 'ord-3', clientName: 'David Chen', clientEmail: 'david@example.com', clientPhone: '+1 555-0303', service: 'Video Editing', category: 'Video Editing', status: 'Completed', paymentStatus: 'Verified', deadline: '2026-01-30', assignedTo: 'admin', details: 'Product launch video - 3 minutes', budget: '$800', paymentMethod: 'QR Code', transactionId: 'TXN11223344', paymentScreenshot: '', fileAttachment: '', fileName: '', policyAccepted: true, createdAt: Date.now() - 604800000 },
];

const defaultClients: Client[] = [
  { id: 'cli-1', name: 'Alex Rivera', email: 'alex@example.com', phone: '+1 555-0101', company: 'Gaming Co', notes: 'Regular client, prefers bold colors', totalOrders: 8, createdAt: Date.now() - 2592000000 },
  { id: 'cli-2', name: 'Sarah Mitchell', email: 'sarah@example.com', phone: '+1 555-0202', company: 'Fashion Brand', notes: 'Needs monthly content packs', totalOrders: 5, createdAt: Date.now() - 5184000000 },
  { id: 'cli-3', name: 'David Chen', email: 'david@example.com', phone: '+1 555-0303', company: 'Tech Startup', notes: 'High-budget projects, quality focused', totalOrders: 3, createdAt: Date.now() - 7776000000 },
];

// ── Context Shape ──
interface StoreContextType {
  thumbnails: PortfolioItem[]; addThumbnail: (item: PortfolioItem) => void; removeThumbnail: (id: string) => void;
  socialPosts: SocialPost[]; addSocialPost: (item: SocialPost) => void; removeSocialPost: (id: string) => void;
  videos: VideoItem[]; addVideo: (item: VideoItem) => void; removeVideo: (id: string) => void;
  settings: SiteSettings; updateSettings: (data: Partial<SiteSettings>) => void;
  updateStat: (index: number, stat: SiteStat) => void;
  updateService: (id: string, data: Partial<ServiceItem>) => void;
  updateContact: (data: Partial<ContactInfo>) => void; resetSettings: () => void;
  messages: Message[]; unreadCount: number;
  addMessage: (msg: Omit<Message, 'id' | 'createdAt' | 'read'>) => void;
  markRead: (id: string) => void; markAllRead: () => void;
  deleteMessage: (id: string) => void; clearMessages: () => void;
  // Orders
  orders: Order[]; addOrder: (o: Omit<Order, 'id' | 'createdAt'>) => void;
  updateOrder: (id: string, data: Partial<Order>) => void; deleteOrder: (id: string) => void;
  // Clients
  clients: Client[]; addClient: (c: Omit<Client, 'id' | 'createdAt'>) => void;
  updateClient: (id: string, data: Partial<Client>) => void; deleteClient: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  // ── Thumbnails ──
  const [thumbnails, setThumbnails] = useState<PortfolioItem[]>(() => load(KEYS.thumbnails, defaultThumbnails));
  useEffect(() => { save(KEYS.thumbnails, thumbnails); }, [thumbnails]);
  const addThumbnail = useCallback((item: PortfolioItem) => setThumbnails((p) => [item, ...p]), []);
  const removeThumbnail = useCallback((id: string) => setThumbnails((p) => p.filter((i) => i.id !== id)), []);

  // ── Social ──
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(() => load(KEYS.social, defaultSocial));
  useEffect(() => { save(KEYS.social, socialPosts); }, [socialPosts]);
  const addSocialPost = useCallback((item: SocialPost) => setSocialPosts((p) => [item, ...p]), []);
  const removeSocialPost = useCallback((id: string) => setSocialPosts((p) => p.filter((i) => i.id !== id)), []);

  // ── Videos ──
  const [videos, setVideos] = useState<VideoItem[]>(() => load(KEYS.videos, defaultVideos));
  useEffect(() => { save(KEYS.videos, videos); }, [videos]);
  const addVideo = useCallback((item: VideoItem) => setVideos((p) => [item, ...p]), []);
  const removeVideo = useCallback((id: string) => setVideos((p) => p.filter((i) => i.id !== id)), []);

  // ── Settings ──
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const stored = load<SiteSettings | null>(KEYS.settings, null);
    return stored ? { ...defaultSettings, ...stored } : defaultSettings;
  });
  useEffect(() => { save(KEYS.settings, settings); }, [settings]);
  const updateSettings = useCallback((data: Partial<SiteSettings>) => setSettings((p) => ({ ...p, ...data })), []);
  const updateStat = useCallback((index: number, stat: SiteStat) => {
    setSettings((p) => { const s = [...p.stats]; s[index] = stat; return { ...p, stats: s }; });
  }, []);
  const updateService = useCallback((id: string, data: Partial<ServiceItem>) => {
    setSettings((p) => ({ ...p, services: p.services.map((s) => s.id === id ? { ...s, ...data } : s) }));
  }, []);
  const updateContact = useCallback((data: Partial<ContactInfo>) => {
    setSettings((p) => ({ ...p, contact: { ...p.contact, ...data } }));
  }, []);
  const resetSettings = useCallback(() => { setSettings(defaultSettings); localStorage.removeItem(KEYS.settings); }, []);

  // ── Messages ──
  const [messages, setMessages] = useState<Message[]>(() => load(KEYS.messages, []));
  useEffect(() => { save(KEYS.messages, messages); }, [messages]);
  const addMessage = useCallback((msg: Omit<Message, 'id' | 'createdAt' | 'read'>) => {
    setMessages((p) => [{ ...msg, id: uid(), createdAt: Date.now(), read: false }, ...p]);
  }, []);
  const markRead = useCallback((id: string) => setMessages((p) => p.map((m) => m.id === id ? { ...m, read: true } : m)), []);
  const markAllRead = useCallback(() => setMessages((p) => p.map((m) => ({ ...m, read: true }))), []);
  const deleteMessage = useCallback((id: string) => setMessages((p) => p.filter((m) => m.id !== id)), []);
  const clearMessages = useCallback(() => { setMessages([]); localStorage.removeItem(KEYS.messages); }, []);
  const unreadCount = messages.filter((m) => !m.read).length;

  // ── Orders ──
  const [orders, setOrders] = useState<Order[]>(() => load(KEYS.orders, defaultOrders));
  useEffect(() => { save(KEYS.orders, orders); }, [orders]);
  const addOrder = useCallback((o: Omit<Order, 'id' | 'createdAt'>) => {
    setOrders((p) => [{ ...o, id: uid(), createdAt: Date.now() }, ...p]);
  }, []);
  const updateOrder = useCallback((id: string, data: Partial<Order>) => {
    setOrders((p) => p.map((o) => o.id === id ? { ...o, ...data } : o));
  }, []);
  const deleteOrder = useCallback((id: string) => setOrders((p) => p.filter((o) => o.id !== id)), []);

  // ── Clients ──
  const [clients, setClients] = useState<Client[]>(() => load(KEYS.clients, defaultClients));
  useEffect(() => { save(KEYS.clients, clients); }, [clients]);
  const addClient = useCallback((c: Omit<Client, 'id' | 'createdAt'>) => {
    setClients((p) => [{ ...c, id: uid(), createdAt: Date.now() }, ...p]);
  }, []);
  const updateClient = useCallback((id: string, data: Partial<Client>) => {
    setClients((p) => p.map((c) => c.id === id ? { ...c, ...data } : c));
  }, []);
  const deleteClient = useCallback((id: string) => setClients((p) => p.filter((c) => c.id !== id)), []);

  return (
    <StoreContext.Provider value={{
      thumbnails, addThumbnail, removeThumbnail,
      socialPosts, addSocialPost, removeSocialPost,
      videos, addVideo, removeVideo,
      settings, updateSettings, updateStat, updateService, updateContact, resetSettings,
      messages, unreadCount, addMessage, markRead, markAllRead, deleteMessage, clearMessages,
      orders, addOrder, updateOrder, deleteOrder,
      clients, addClient, updateClient, deleteClient,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be inside StoreProvider');
  return ctx;
}
