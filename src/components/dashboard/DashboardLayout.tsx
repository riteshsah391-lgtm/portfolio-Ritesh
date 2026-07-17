import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ShoppingCart, Users, Settings, MessageSquare, ImageIcon,
  Send, Clapperboard, LogOut, Menu, ChevronRight, Sparkles, Globe,
  ShieldAlert, UserCog, Mail
} from 'lucide-react';
import { useAuth, hasPermission, type UserRole } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface NavItem {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  permission: string;
  badge?: number;
}

interface DashboardLayoutProps {
  activePage: string;
  onNavigate: (page: string) => void;
  children: ReactNode;
}

const roleColors: Record<UserRole, string> = {
  admin: 'from-primary to-accent',
  client_support: 'from-emerald-500 to-teal-400',
  social_media: 'from-purple-500 to-pink-500',
};

const roleTitles: Record<UserRole, string> = {
  admin: 'Admin Dashboard',
  client_support: 'Client Support',
  social_media: 'Social Media Manager',
};

export default function DashboardLayout({ activePage, onNavigate, children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const { unreadCount, orders } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const pendingOrders = orders.filter((o) => o.status === 'Pending').length;

  const allNavItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, permission: 'dashboard' },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, permission: 'orders', badge: pendingOrders },
    { id: 'clients', label: 'Clients', icon: Users, permission: 'clients' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, permission: 'messages', badge: unreadCount },
    { id: 'social_posts', label: 'Social Posts', icon: Send, permission: 'social_posts' },
    { id: 'thumbnails', label: 'Thumbnails', icon: ImageIcon, permission: 'thumbnails' },
    { id: 'videos', label: 'Videos', icon: Clapperboard, permission: 'videos' },
    { id: 'users', label: 'User Accounts', icon: UserCog, permission: 'manage_accounts' },
    { id: 'site_settings', label: 'Site Settings', icon: Settings, permission: 'site_settings' },
    { id: 'contact_settings', label: 'Contact Page', icon: Mail, permission: 'contact_settings' },
    { id: 'website', label: 'View Website', icon: Globe, permission: 'dashboard' },
  ];

  const navItems = allNavItems.filter((n) => hasPermission(user.role, n.permission));

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-navy-600/30">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleColors[user.role]} flex items-center justify-center`}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-heading font-bold text-text-primary">PixelCraft</p>
            <p className="text-[10px] text-text-muted">{roleTitles[user.role]}</p>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => { onNavigate(item.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
              activePage === item.id
                ? 'bg-primary/10 text-primary border border-primary/20'
                : 'text-text-muted hover:text-text-primary hover:bg-navy-700/50'
            }`}
          >
            <item.icon className="w-4 h-4 shrink-0" />
            <span className="flex-1 text-left">{item.label}</span>
            {(item.badge ?? 0) > 0 && (
              <span className="w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">{item.badge}</span>
            )}
            {activePage === item.id && <ChevronRight className="w-3 h-3 text-primary" />}
          </button>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="px-3 py-4 border-t border-navy-600/30">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${roleColors[user.role]} flex items-center justify-center text-xs font-bold text-white`}>
            {user.displayName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-text-primary truncate">{user.displayName}</p>
            <p className="text-[10px] text-text-muted">@{user.username}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-navy-800 border-r border-navy-600/30 flex-col shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] lg:hidden" onClick={() => setSidebarOpen(false)}>
            <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ type: 'spring', damping: 25 }} className="absolute left-0 top-0 bottom-0 w-72 bg-navy-800 border-r border-navy-600/30 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <SidebarContent />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-[50] bg-navy-800/80 backdrop-blur-xl border-b border-navy-600/30 px-4 lg:px-8 py-3">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-10 h-10 rounded-xl bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-lg font-heading font-bold text-text-primary capitalize">
                {activePage === 'overview' ? roleTitles[user.role] : activePage.replace(/_/g, ' ')}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${roleColors[user.role]} text-white`}>
                {user.role.replace(/_/g, ' ')}
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

// ── Access Denied Component ──
export function AccessDenied() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6">
        <ShieldAlert className="w-10 h-10 text-red-400" />
      </div>
      <h2 className="text-2xl font-heading font-bold text-text-primary mb-2">Access Denied</h2>
      <p className="text-text-muted max-w-md">You don't have permission to view this page. Contact your administrator for access.</p>
    </div>
  );
}
