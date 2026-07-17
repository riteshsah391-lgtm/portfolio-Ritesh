import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Trash2, Edit3, X, Save, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

export default function ClientsPage() {
  const { clients, addClient, updateClient, deleteClient } = useStore();
  const { hasAccess } = useAuth();
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', notes: '', totalOrders: 0 });

  const filtered = clients.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()) || c.company.toLowerCase().includes(search.toLowerCase()));
  const openNew = () => { setForm({ name: '', email: '', phone: '', company: '', notes: '', totalOrders: 0 }); setEditId(null); setShowForm(true); };
  const openEdit = (c: typeof clients[0]) => { setForm({ name: c.name, email: c.email, phone: c.phone, company: c.company, notes: c.notes, totalOrders: c.totalOrders }); setEditId(c.id); setShowForm(true); };
  const handleSave = () => { if (editId) updateClient(editId, form); else addClient(form); setShowForm(false); };
  const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div><h2 className="text-xl font-heading font-bold text-text-primary">Clients</h2><p className="text-xs text-text-muted mt-1">{clients.length} total clients</p></div>
        {hasAccess('update_client_details') && <button onClick={openNew} className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg transition-all"><Plus className="w-4 h-4" /> Add Client</button>}
      </div>
      <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" /><input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search clients..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-800 border border-navy-600/30 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-all" /></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <motion.div key={c.id} layout className="rounded-2xl bg-navy-800 border border-navy-600/30 p-5 hover:border-navy-600/60 transition-all">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm shrink-0">{c.name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{c.name}</p>
                <p className="text-xs text-text-muted truncate">{c.email}</p>
                {c.company && <p className="text-xs text-primary-light mt-1">{c.company}</p>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(c)} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary/10 transition-all"><Edit3 className="w-3 h-3" /></button>
                {hasAccess('assign_orders') && <button onClick={() => { if (confirm(`Delete "${c.name}"?`)) deleteClient(c.id); }} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3 h-3" /></button>}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
              {c.phone && <span>{c.phone}</span>}
              <span className="ml-auto font-semibold text-primary-light">{c.totalOrders} orders</span>
            </div>
            {c.notes && <p className="mt-2 text-xs text-text-muted bg-navy-700/30 rounded-lg px-3 py-2 line-clamp-2">{c.notes}</p>}
          </motion.div>
        ))}
        {filtered.length === 0 && <div className="col-span-full text-center py-12 text-text-muted">No clients found</div>}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-md rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-navy-600/30">
                <h3 className="text-lg font-heading font-bold text-text-primary flex items-center gap-2"><User className="w-5 h-5 text-emerald-400" />{editId ? 'Edit Client' : 'New Client'}</h3>
                <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-text-primary"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-6 space-y-4">
                <div><label className="block text-xs text-text-muted mb-1">Name</label><input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inp} placeholder="John Doe" /></div>
                <div><label className="block text-xs text-text-muted mb-1">Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inp} placeholder="john@example.com" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs text-text-muted mb-1">Phone</label><input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inp} placeholder="+1 555-0101" /></div>
                  <div><label className="block text-xs text-text-muted mb-1">Company</label><input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inp} placeholder="Company Inc" /></div>
                </div>
                <div><label className="block text-xs text-text-muted mb-1">Notes</label><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} className={inp + ' resize-none'} placeholder="Client notes..." /></div>
                <button onClick={handleSave} className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"><Save className="w-4 h-4" />{editId ? 'Update Client' : 'Add Client'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
