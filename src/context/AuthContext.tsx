import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

// ── Types ──
export type UserRole = 'admin' | 'client_support' | 'social_media';

export interface UserAccount {
  username: string;
  password: string;
  role: UserRole;
  displayName: string;
}

export interface AuthUser {
  username: string;
  role: UserRole;
  displayName: string;
}

// ── Storage ──
const ACCOUNTS_KEY = 'pixelcraft_accounts';
const SESSION_KEY = 'pixelcraft_session';

const defaultAccounts: UserAccount[] = [
  { username: 'admin', password: 'admin123', role: 'admin', displayName: 'Admin' },
  { username: 'support', password: 'support123', role: 'client_support', displayName: 'Client Support Manager' },
  { username: 'social', password: 'social123', role: 'social_media', displayName: 'Social Media Manager' },
];

function loadAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {/* */}
  return defaultAccounts;
}

function saveAccounts(accounts: UserAccount[]) {
  try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); } catch {/* */}
}

// ── Permission Map ──
export const PERMISSIONS: Record<UserRole, string[]> = {
  admin: [
    'dashboard', 'orders', 'clients', 'payments', 'services', 'settings',
    'analytics', 'users', 'thumbnails', 'social_posts', 'videos',
    'messages', 'site_settings', 'contact_settings', 'assign_orders',
    'manage_accounts', 'social_media_section',
  ],
  client_support: [
    'dashboard', 'orders', 'clients', 'messages',
    'update_client_details', 'set_deadlines', 'change_order_status',
  ],
  social_media: [
    'dashboard', 'social_posts', 'social_media_section',
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return PERMISSIONS[role].includes(permission);
}

// ── Context ──
interface AuthContextType {
  user: AuthUser | null;
  accounts: UserAccount[];
  login: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  isAuthenticated: boolean;
  hasAccess: (permission: string) => boolean;
  // Admin-only account management
  updatePassword: (username: string, newPassword: string) => boolean;
  updateAccount: (username: string, data: Partial<UserAccount>) => boolean;
  addAccount: (acc: UserAccount) => boolean;
  deleteAccount: (username: string) => boolean;
  getAllAccounts: () => UserAccount[];
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<UserAccount[]>(loadAccounts);
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch {/* */}
    return null;
  });

  useEffect(() => { saveAccounts(accounts); }, [accounts]);
  useEffect(() => {
    if (user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(SESSION_KEY);
  }, [user]);

  const login = useCallback((username: string, password: string) => {
    const trimUser = username.trim().toLowerCase();
    const account = accounts.find(
      (a) => a.username.toLowerCase() === trimUser && a.password === password
    );
    if (!account) return { success: false, error: 'Invalid username or password.' };
    const authUser: AuthUser = { username: account.username, role: account.role, displayName: account.displayName };
    setUser(authUser);
    return { success: true };
  }, [accounts]);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem(SESSION_KEY);
  }, []);

  const hasAccess = useCallback((permission: string) => {
    if (!user) return false;
    return hasPermission(user.role, permission);
  }, [user]);

  const updatePassword = useCallback((username: string, newPassword: string) => {
    setAccounts((prev) => prev.map((a) =>
      a.username === username ? { ...a, password: newPassword } : a
    ));
    return true;
  }, []);

  const updateAccount = useCallback((username: string, data: Partial<UserAccount>) => {
    setAccounts((prev) => prev.map((a) =>
      a.username === username ? { ...a, ...data } : a
    ));
    return true;
  }, []);

  const addAccount = useCallback((acc: UserAccount) => {
    if (accounts.some(a => a.username === acc.username)) return false;
    setAccounts(prev => [...prev, acc]);
    return true;
  }, [accounts]);

  const deleteAccount = useCallback((username: string) => {
    if (username === 'admin') return false; // Protect main admin
    setAccounts(prev => prev.filter(a => a.username !== username));
    return true;
  }, []);

  const getAllAccounts = useCallback(() => accounts, [accounts]);

  return (
    <AuthContext.Provider value={{
      user, accounts, login, logout,
      isAuthenticated: !!user,
      hasAccess, updatePassword, updateAccount, addAccount, deleteAccount, getAllAccounts,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
