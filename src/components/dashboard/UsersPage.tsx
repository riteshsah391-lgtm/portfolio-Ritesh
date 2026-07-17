import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, KeyRound, Eye, EyeOff, Save, X, AlertCircle, CheckCircle, Trash2, UserPlus } from 'lucide-react';
import { useAuth, type UserRole } from '../../context/AuthContext';

const roleColors: Record<UserRole, string> = { admin: 'from-primary to-accent', client_support: 'from-emerald-500 to-teal-400', social_media: 'from-purple-500 to-pink-500' };
const roleLabels: Record<UserRole, string> = { admin: 'Admin', client_support: 'Client Support', social_media: 'Social Media' };

export default function UsersPage() {
  const { accounts, updatePassword, updateAccount, addAccount, deleteAccount } = useAuth();
  const [editUser, setEditUser] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  
  // Form states
  const [newPw, setNewPw] = useState('');
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('client_support');
  
  const [showPw, setShowPw] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const openEdit = (u: typeof accounts[0]) => { setEditUser(u.username); setNewPw(''); setNewName(u.displayName); setSuccess(''); setError(''); };
  
  const handleSave = () => {
    if (newPw && newPw.length < 4) { setError('Password must be at least 4 characters.'); return; }
    if (newName.trim()) updateAccount(editUser!, { displayName: newName.trim() });
    if (newPw) updatePassword(editUser!, newPw);
    setSuccess('Account updated successfully!');
    setNewPw('');
    setTimeout(() => { setSuccess(''); setEditUser(null); }, 1500);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername.trim() || !newPw.trim() || !newName.trim()) { setError('All fields are required.'); return; }
    const res = addAccount({ username: newUsername.trim(), password: newPw, displayName: newName.trim(), role: newRole });
    if (!res) { setError('Username already exists.'); return; }
    setSuccess('Staff account created!');
    setTimeout(() => { setShowAdd(false); setSuccess(''); resetForm(); }, 1500);
  };

  const resetForm = () => { setNewName(''); setNewUsername(''); setNewPw(''); setNewRole('client_support'); setError(''); };

  const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-heading font-bold text-text-primary">User Accounts</h2><p className="text-xs text-text-muted mt-1">Manage staff login credentials</p></div>
        <button onClick={() => { resetForm(); setShowAdd(true); }} className="px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg transition-all"><UserPlus className="w-4 h-4" /> Add Staff</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {accounts.map((acc) => (
          <motion.div key={acc.username} layout className="rounded-2xl bg-navy-800 border border-navy-600/30 p-5 group relative">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${roleColors[acc.role]} flex items-center justify-center text-white font-bold text-lg`}>{acc.displayName[0]}</div>
              <div>
                <p className="text-sm font-semibold text-text-primary">{acc.displayName}</p>
                <p className="text-xs text-text-muted">@{acc.username}</p>
              </div>
            </div>
            <div className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${roleColors[acc.role]} text-white inline-block mb-4`}>{roleLabels[acc.role]}</div>
            <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
              <KeyRound className="w-3 h-3" /> Password: {'•'.repeat(acc.password.length)}
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(acc)} className="flex-1 px-3 py-2 rounded-xl bg-navy-700/50 border border-navy-600/30 text-text-secondary text-xs font-medium hover:border-primary/30 hover:text-primary transition-all flex items-center justify-center gap-2"><Shield className="w-3 h-3" /> Manage</button>
              {acc.username !== 'admin' && (
                <button onClick={() => { if (confirm('Delete account?')) deleteAccount(acc.username); }} className="w-9 h-9 rounded-xl bg-navy-700/50 border border-navy-600/30 text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {(editUser || showAdd) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4" onClick={() => { setEditUser(null); setShowAdd(false); }}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-sm rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-navy-600/30">
                <h3 className="text-lg font-heading font-bold text-text-primary">{showAdd ? 'Create Staff Account' : `Edit @${editUser}`}</h3>
                <button onClick={() => { setEditUser(null); setShowAdd(false); }} className="w-8 h-8 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-text-primary"><X className="w-4 h-4" /></button>
              </div>
              <form onSubmit={showAdd ? handleAdd : (e) => { e.preventDefault(); handleSave(); }} className="p-6 space-y-4">
                {showAdd && (
                   <div><label className="block text-xs text-text-muted mb-1 uppercase tracking-wider">Username</label><input type="text" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} className={inp} placeholder="e.g. jason_mod" required /></div>
                )}
                <div><label className="block text-xs text-text-muted mb-1 uppercase tracking-wider">Display Name</label><input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} className={inp} placeholder="e.g. Jason Smith" required /></div>
                {showAdd && (
                  <div>
                    <label className="block text-xs text-text-muted mb-1 uppercase tracking-wider">Role</label>
                    <div className="flex gap-2">
                       {(['client_support', 'social_media'] as const).map(r => (
                         <button key={r} type="button" onClick={() => setNewRole(r)} className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase border transition-all ${newRole === r ? 'bg-primary/20 border-primary text-primary' : 'bg-navy-700/50 border-navy-600/50 text-text-muted'}`}>{r.replace('_', ' ')}</button>
                       ))}
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-xs text-text-muted mb-1 uppercase tracking-wider">{showAdd ? 'Password' : 'New Password (Optional)'}</label>
                  <div className="relative">
                    <input type={showPw ? 'text' : 'password'} value={newPw} onChange={(e) => { setNewPw(e.target.value); setError(''); }} placeholder={showAdd ? "Min 4 characters" : "Leave blank to keep current"} className={inp + ' pr-10'} required={showAdd} />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-text-muted hover:text-text-primary">{showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button>
                  </div>
                </div>
                {error && <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20"><AlertCircle className="w-3.5 h-3.5 text-red-400" /><p className="text-[11px] text-red-300">{error}</p></div>}
                {success && <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20"><CheckCircle className="w-3.5 h-3.5 text-green-400" /><p className="text-[11px] text-green-300">{success}</p></div>}
                <button type="submit" className="w-full px-4 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"><Save className="w-4 h-4" /> {showAdd ? 'Create Account' : 'Save Changes'}</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
