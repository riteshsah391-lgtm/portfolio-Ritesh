import { useState, useEffect, useCallback } from 'react';

// ──── Types ────
export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string; // base64 data URL or external URL
  createdAt: number;
}

export interface SocialPost extends PortfolioItem {
  platform: 'Instagram' | 'Facebook';
  likes: string;
  comments: string;
}

export interface VideoItem extends PortfolioItem {
  duration: string;
  tools: string[];
}

// ──── Site Settings Types ────
export interface SiteStat {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  color: string;
  iconName: string;
}

export interface ContactInfo {
  email: string;
  emailSubtitle: string;
  phone: string;
  phoneSubtitle: string;
  location: string;
  locationSubtitle: string;
  responseTime: string;
  responseSubtitle: string;
  contactHeading: string;
  contactSubtitle: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
  createdAt: number;
  read: boolean;
}

export interface CategoryPrice {
  id: string;
  label: string;
  price: string;
}

export interface SiteSettings {
  studioName: string;
  studioNameAccent: string;
  studioTagline: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroSubtitle: string;
  stats: SiteStat[];
  services: ServiceItem[];
  prices: CategoryPrice[];
  contact: ContactInfo;
}

// ──── Storage Keys ────
const KEYS = {
  thumbnails: 'pixelcraft_thumbnails',
  social: 'pixelcraft_social',
  videos: 'pixelcraft_videos',
  settings: 'pixelcraft_settings',
  messages: 'pixelcraft_messages',
} as const;

// ──── Default data ────
export const defaultThumbnails: PortfolioItem[] = [
  {
    id: 'default-t1',
    title: 'Abstract Geometric Design',
    category: 'Thumbnail',
    image: 'https://images.pexels.com/photos/2457317/pexels-photo-2457317.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Vibrant geometric abstract thumbnail with dynamic shapes and pastel colors.',
    createdAt: Date.now(),
  },
  {
    id: 'default-t2',
    title: 'Colorful Art Composition',
    category: 'Thumbnail',
    image: 'https://images.pexels.com/photos/1154723/pexels-photo-1154723.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Eye-catching abstract artwork featuring vibrant colors and dynamic patterns.',
    createdAt: Date.now(),
  },
  {
    id: 'default-t3',
    title: 'Textured Art Canvas',
    category: 'Graphic Design',
    image: 'https://images.pexels.com/photos/1012982/pexels-photo-1012982.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Colorful acrylic painting with rich texture and vibrant hues.',
    createdAt: Date.now(),
  },
  {
    id: 'default-t4',
    title: 'Geometric Overlay Pattern',
    category: 'Thumbnail',
    image: 'https://images.pexels.com/photos/4252893/pexels-photo-4252893.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Dynamic geometric pattern with overlapping shapes and vibrant colors.',
    createdAt: Date.now(),
  },
  {
    id: 'default-t5',
    title: 'Creative Concept Design',
    category: 'Graphic Design',
    image: 'https://images.pexels.com/photos/6991387/pexels-photo-6991387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Creative concept design with vibrant colored elements on clean background.',
    createdAt: Date.now(),
  },
  {
    id: 'default-t6',
    title: 'Gradient Abstract Art',
    category: 'Thumbnail',
    image: 'https://images.pexels.com/photos/33783107/pexels-photo-33783107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    description: 'Abstract gradient design with warm tones and flowing forms.',
    createdAt: Date.now(),
  },
];

export const defaultSocial: SocialPost[] = [
  {
    id: 'default-s1',
    platform: 'Instagram',
    title: 'Product Showcase Post',
    image: 'https://images.pexels.com/photos/7661410/pexels-photo-7661410.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '2.4K',
    comments: '186',
    description: 'Clean, modern product showcase designed for maximum engagement.',
    category: 'Instagram',
    createdAt: Date.now(),
  },
  {
    id: 'default-s2',
    platform: 'Facebook',
    title: 'Brand Identity Post',
    image: 'https://images.pexels.com/photos/7661590/pexels-photo-7661590.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '1.8K',
    comments: '92',
    description: 'Strategic branding post designed to reinforce brand identity and values.',
    category: 'Facebook',
    createdAt: Date.now(),
  },
  {
    id: 'default-s3',
    platform: 'Instagram',
    title: 'Creative Campaign',
    image: 'https://images.pexels.com/photos/7661185/pexels-photo-7661185.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '3.1K',
    comments: '234',
    description: 'Marketing campaign visuals crafted for viral reach and engagement.',
    category: 'Instagram',
    createdAt: Date.now(),
  },
  {
    id: 'default-s4',
    platform: 'Facebook',
    title: 'Social Media Ad',
    image: 'https://images.pexels.com/photos/7661184/pexels-photo-7661184.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '4.2K',
    comments: '312',
    description: 'High-converting ad creative with compelling visual hierarchy.',
    category: 'Facebook',
    createdAt: Date.now(),
  },
  {
    id: 'default-s5',
    platform: 'Instagram',
    title: 'Story Highlight Design',
    image: 'https://images.pexels.com/photos/12802261/pexels-photo-12802261.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '1.5K',
    comments: '78',
    description: 'Custom story highlight covers with cohesive brand aesthetics.',
    category: 'Instagram',
    createdAt: Date.now(),
  },
  {
    id: 'default-s6',
    platform: 'Facebook',
    title: 'Event Promotion Post',
    image: 'https://images.pexels.com/photos/5361087/pexels-photo-5361087.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    likes: '2.7K',
    comments: '145',
    description: 'Social media marketing post designed to drive event registrations.',
    category: 'Facebook',
    createdAt: Date.now(),
  },
];

export const defaultVideos: VideoItem[] = [
  {
    id: 'default-v1',
    title: 'Professional Color Grading',
    category: 'Color Grade',
    image: 'https://images.pexels.com/photos/32774292/pexels-photo-32774292.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '4:32',
    description: 'Advanced color grading workflow using professional editing software.',
    tools: ['DaVinci Resolve', 'LUTs', 'Color Wheels'],
    createdAt: Date.now(),
  },
  {
    id: 'default-v2',
    title: 'Timeline Editing Mastery',
    category: 'Editing',
    image: 'https://images.pexels.com/photos/29505140/pexels-photo-29505140.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '8:15',
    description: 'Precise timeline editing with seamless cuts and transitions.',
    tools: ['Premiere Pro', 'After Effects', 'Audition'],
    createdAt: Date.now(),
  },
  {
    id: 'default-v3',
    title: 'Cinematic Video Production',
    category: 'Production',
    image: 'https://images.pexels.com/photos/24497392/pexels-photo-24497392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '12:48',
    description: 'Full cinematic production setup with curved monitor workspace.',
    tools: ['4K Editing', 'HDR', 'Surround Sound'],
    createdAt: Date.now(),
  },
  {
    id: 'default-v4',
    title: 'Camera & Field Recording',
    category: 'Production',
    image: 'https://images.pexels.com/photos/5274483/pexels-photo-5274483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '6:20',
    description: 'Professional field recording and camera work for documentary-style content.',
    tools: ['Cinema Camera', 'Stabilizer', 'ND Filters'],
    createdAt: Date.now(),
  },
  {
    id: 'default-v5',
    title: 'Audio & Visual Sync',
    category: 'Post-Production',
    image: 'https://images.pexels.com/photos/257904/pexels-photo-257904.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '5:45',
    description: 'Professional audio-visual synchronization with waveform analysis.',
    tools: ['Pro Tools', 'Waveform', 'Sync Tools'],
    createdAt: Date.now(),
  },
  {
    id: 'default-v6',
    title: 'Multi-Screen Studio Setup',
    category: 'Editing',
    image: 'https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    duration: '10:30',
    description: 'Professional multi-monitor editing workspace.',
    tools: ['Multi-Monitor', 'Stream Deck', 'Pro Audio'],
    createdAt: Date.now(),
  },
];

// ──── Helper: read from localStorage or use defaults ────
function loadFromStorage<T>(key: string, defaults: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T[];
  } catch { /* ignore parse errors */ }
  return defaults;
}

function saveToStorage<T>(key: string, data: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { /* quota exceeded – fail silently */ }
}

// ──── File → base64 ────
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ──── Generate unique ID ────
export function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// ──── Hooks ────
export function useThumbnails() {
  const [items, setItems] = useState<PortfolioItem[]>(() =>
    loadFromStorage(KEYS.thumbnails, defaultThumbnails)
  );

  useEffect(() => { saveToStorage(KEYS.thumbnails, items); }, [items]);

  const add = useCallback((item: PortfolioItem) => {
    setItems((prev) => [item, ...prev]);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const update = useCallback((id: string, data: Partial<PortfolioItem>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
  }, []);

  return { items, add, remove, update };
}

export function useSocialPosts() {
  const [items, setItems] = useState<SocialPost[]>(() =>
    loadFromStorage(KEYS.social, defaultSocial)
  );

  useEffect(() => { saveToStorage(KEYS.social, items); }, [items]);

  const add = useCallback((item: SocialPost) => {
    setItems((prev) => [item, ...prev]);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const update = useCallback((id: string, data: Partial<SocialPost>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
  }, []);

  return { items, add, remove, update };
}

export function useVideos() {
  const [items, setItems] = useState<VideoItem[]>(() =>
    loadFromStorage(KEYS.videos, defaultVideos)
  );

  useEffect(() => { saveToStorage(KEYS.videos, items); }, [items]);

  const add = useCallback((item: VideoItem) => {
    setItems((prev) => [item, ...prev]);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const update = useCallback((id: string, data: Partial<VideoItem>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...data } : i)));
  }, []);

  return { items, add, remove, update };
}

// ──── Default Site Settings ────
export const defaultSettings: SiteSettings = {
  studioName: 'Pixel',
  studioNameAccent: 'Craft',
  studioTagline: 'Available for Freelance Work',
  heroHeadingLine1: 'Creative',
  heroHeadingLine2: 'Design Studio',
  heroSubtitle: 'Crafting stunning thumbnails, social media content, and cinematic videos that captivate audiences and elevate brands.',
  stats: [
    { value: '250+', label: 'Projects Done' },
    { value: '120+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '50+', label: 'Video Edits' },
  ],
  services: [
    { id: 'svc-1', title: 'Graphic Design', description: 'Eye-catching thumbnails, banners, and visual graphics designed to maximize clicks and engagement.', features: ['YouTube Thumbnails', 'Banner Design', 'Brand Identity'], color: 'from-blue-500 to-cyan-400', iconName: 'Palette' },
    { id: 'svc-2', title: 'Instagram Posts', description: 'Scroll-stopping Instagram content that builds your brand presence and drives engagement.', features: ['Feed Posts', 'Story Design', 'Carousel Content'], color: 'from-purple-500 to-pink-500', iconName: 'Image' },
    { id: 'svc-3', title: 'Facebook Posts', description: 'Professional Facebook content designed to increase reach, engagement, and brand awareness.', features: ['Post Design', 'Cover Photos', 'Ad Creatives'], color: 'from-blue-600 to-blue-400', iconName: 'ThumbsUp' },
    { id: 'svc-4', title: 'Video Editing', description: 'Cinematic video editing with seamless transitions, color grading, and professional effects.', features: ['Color Grading', 'Motion Graphics', 'Sound Design'], color: 'from-orange-500 to-red-500', iconName: 'Video' },
    { id: 'svc-5', title: 'YouTube Content', description: 'Complete YouTube video production from editing to thumbnail creation for maximum impact.', features: ['Intro/Outro', 'Subscribe Animations', 'End Screens'], color: 'from-red-500 to-rose-500', iconName: 'MonitorPlay' },
    { id: 'svc-6', title: 'Brand Identity', description: 'Cohesive visual brand systems that make your business stand out and stay memorable.', features: ['Logo Design', 'Style Guides', 'Visual Systems'], color: 'from-emerald-500 to-teal-400', iconName: 'Layers' },
  ],
  prices: [
    { id: 'thumbnail', label: 'Thumbnail Design', price: '$25 - $100' },
    { id: 'social', label: 'Social Media Design', price: '$30 - $150' },
    { id: 'video', label: 'Video Editing', price: '$100 - $1,000' },
    { id: 'brand', label: 'Brand Identity', price: '$200 - $2,000' },
    { id: 'youtube', label: 'YouTube Content', price: '$150 - $800' },
    { id: 'motion', label: 'Motion Graphics', price: '$200 - $1,500' },
  ],
  contact: {
    email: 'hello@pixelcraft.studio',
    emailSubtitle: 'Drop me a line anytime',
    phone: '+1 (555) 123-4567',
    phoneSubtitle: 'Mon-Fri from 9am to 6pm',
    location: 'Remote Worldwide',
    locationSubtitle: 'Working across all timezones',
    responseTime: 'Within 24 Hours',
    responseSubtitle: 'Quick turnaround guaranteed',
    contactHeading: "Let's Work Together",
    contactSubtitle: "Have a project in mind? Let's bring your vision to life with stunning designs and cinematic edits.",
  },
};

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
      const raw = localStorage.getItem(KEYS.settings);
      if (raw) {
        const parsed = JSON.parse(raw) as SiteSettings;
        return { ...defaultSettings, ...parsed };
      }
    } catch { /* ignore */ }
    return defaultSettings;
  });

  useEffect(() => {
    try { localStorage.setItem(KEYS.settings, JSON.stringify(settings)); } catch { /* ignore */ }
  }, [settings]);

  const updateSettings = useCallback((data: Partial<SiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...data }));
  }, []);

  const updateStat = useCallback((index: number, stat: SiteStat) => {
    setSettings((prev) => {
      const newStats = [...prev.stats];
      newStats[index] = stat;
      return { ...prev, stats: newStats };
    });
  }, []);

  const updateService = useCallback((id: string, data: Partial<ServiceItem>) => {
    setSettings((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...data } : s)),
    }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(defaultSettings);
    localStorage.removeItem(KEYS.settings);
  }, []);

  const updateContact = useCallback((data: Partial<ContactInfo>) => {
    setSettings((prev) => ({ ...prev, contact: { ...prev.contact, ...data } }));
  }, []);

  return { settings, updateSettings, updateStat, updateService, updateContact, resetSettings };
}

// ──── Messages Hook ────
export function useMessages() {
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const raw = localStorage.getItem(KEYS.messages);
      if (raw) return JSON.parse(raw) as Message[];
    } catch { /* ignore */ }
    return [];
  });

  useEffect(() => {
    try { localStorage.setItem(KEYS.messages, JSON.stringify(messages)); } catch { /* ignore */ }
  }, [messages]);

  const addMessage = useCallback((msg: Omit<Message, 'id' | 'createdAt' | 'read'>) => {
    const newMsg: Message = { ...msg, id: uid(), createdAt: Date.now(), read: false };
    setMessages((prev) => [newMsg, ...prev]);
  }, []);

  const markRead = useCallback((id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
  }, []);

  const markAllRead = useCallback(() => {
    setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
  }, []);

  const deleteMessage = useCallback((id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(KEYS.messages);
  }, []);

  const unreadCount = messages.filter((m) => !m.read).length;

  return { messages, addMessage, markRead, markAllRead, deleteMessage, clearAll, unreadCount };
}
