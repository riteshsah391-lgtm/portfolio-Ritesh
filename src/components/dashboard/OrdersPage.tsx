import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Trash2, Edit3, X, Save, Clock, Phone, ExternalLink, Image as ImageIcon, FileVideo } from 'lucide-react';
import { useStore, type Order } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

const statusOptions = ['Pending', 'In Progress', 'Completed', 'Cancelled'] as const;
const statusColors: Record<string, string> = {
  Pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'In Progress': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  Cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function OrdersPage() {
  const { orders, addOrder, updateOrder, deleteOrder } = useStore();
  const { hasAccess } = useAuth();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  
  const [form, setForm] = useState<Omit<Order, 'id' | 'createdAt'>>({ 
    clientName: '', clientEmail: '', clientPhone: '', service: '', category: '', 
    status: 'Pending', paymentStatus: 'Unverified', deadline: '', assignedTo: '', details: '', budget: '', 
    paymentMethod: 'QR Code', transactionId: '', paymentScreenshot: '', 
    fileAttachment: '', fileName: '', policyAccepted: true 
  });

  const filtered = orders.filter((o) => {
    const matchSearch = o.clientName.toLowerCase().includes(search.toLowerCase()) || o.service.toLowerCase().includes(search.toLowerCase()) || o.transactionId?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const emptyForm: Omit<Order, 'id' | 'createdAt'> = { 
    clientName: '', clientEmail: '', clientPhone: '', service: '', category: '', 
    status: 'Pending', paymentStatus: 'Unverified', deadline: '', assignedTo: '', details: '', budget: '', 
    paymentMethod: 'QR Code', transactionId: '', paymentScreenshot: '', 
    fileAttachment: '', fileName: '', policyAccepted: true 
  };

  const openNew = () => { setForm(emptyForm); setEditId(null); setShowForm(true); };
  const openEdit = (o: Order) => { 
    setForm({ 
      clientName: o.clientName, clientEmail: o.clientEmail, clientPhone: o.clientPhone, 
      service: o.service, category: o.category, status: o.status, paymentStatus: o.paymentStatus, deadline: o.deadline, 
      assignedTo: o.assignedTo, details: o.details, budget: o.budget, 
      paymentMethod: o.paymentMethod, transactionId: o.transactionId, 
      paymentScreenshot: o.paymentScreenshot, fileAttachment: o.fileAttachment, 
      fileName: o.fileName, policyAccepted: o.policyAccepted 
    }); 
    setEditId(o.id); 
    setShowForm(true); 
  };

  const handleSave = () => {
    if (editId) updateOrder(editId, form);
    else addOrder(form);
    setShowForm(false);
  };

  const inp = "w-full px-3 py-2.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-text-primary">Orders</h2>
          <p className="text-xs text-text-muted mt-1">{orders.length} total orders</p>
        </div>
        {hasAccess('assign_orders') && (
          <button onClick={openNew} className="px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/20 transition-all">
            <Plus className="w-4 h-4" /> New Order
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search client, service, or transaction ID..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-800 border border-navy-600/30 text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-all" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...statusOptions].map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${filterStatus === s ? 'bg-primary text-white' : 'bg-navy-800 text-text-muted border border-navy-600/30 hover:text-text-primary'}`}>{s}</button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl bg-navy-800 border border-navy-600/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-600/30">
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Client & Payment</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Service</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Deadline</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Budget</th>
                <th className="text-right px-5 py-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-600/20">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-navy-700/20 transition-colors">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-text-primary">{o.clientName}</p>
                    <p className="text-xs text-text-muted">{o.clientEmail}</p>
                    {o.transactionId && <p className="text-[10px] text-primary-light mt-1 font-mono">TXID: {o.transactionId}</p>}
                  </td>
                  <td className="px-5 py-3 text-text-secondary">
                    <p className="font-medium">{o.service}</p>
                    <p className="text-[10px] text-text-muted">{o.category}</p>
                  </td>
                  <td className="px-5 py-3">
                    {hasAccess('change_order_status') ? (
                      <select value={o.status} onChange={(e) => updateOrder(o.id, { status: e.target.value as typeof statusOptions[number] })} className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusColors[o.status]} bg-transparent cursor-pointer focus:outline-none appearance-none`}>
                        {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    ) : (
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${statusColors[o.status]}`}>{o.status}</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    {hasAccess('set_deadlines') ? (
                      <input type="date" value={o.deadline} onChange={(e) => updateOrder(o.id, { deadline: e.target.value })} className="bg-transparent text-text-secondary text-xs border-b border-navy-600/30 focus:outline-none focus:border-primary/50 py-1" />
                    ) : (
                      <span className="text-text-secondary text-xs flex items-center gap-1"><Clock className="w-3 h-3" />{o.deadline || 'No deadline'}</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-text-secondary font-semibold">{o.budget}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(o)} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary/10 transition-all"><Edit3 className="w-3 h-3" /></button>
                      {hasAccess('assign_orders') && <button onClick={() => { if (confirm(`Delete order for "${o.clientName}"?`)) deleteOrder(o.id); }} className="w-7 h-7 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-3 h-3" /></button>}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-text-muted">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Form Modal (Admin Edit) */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center bg-navy-900/80 backdrop-blur-xl p-4" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="w-full max-w-2xl rounded-2xl bg-navy-800 border border-navy-600/50 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-navy-600/30">
                <h3 className="text-lg font-heading font-bold text-text-primary">{editId ? 'Manage Order' : 'New Order'}</h3>
                <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg bg-navy-700/50 flex items-center justify-center text-text-muted hover:text-text-primary transition-colors"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-6 space-y-6">
                
                {/* Section: Client Info */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest border-b border-navy-600/20 pb-1">Client Information</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs text-text-muted mb-1">Full Name</label><input type="text" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className={inp} /></div>
                    <div><label className="block text-xs text-text-muted mb-1">Email</label><input type="email" value={form.clientEmail} onChange={(e) => setForm({ ...form, clientEmail: e.target.value })} className={inp} /></div>
                  </div>
                  <div><label className="block text-xs text-text-muted mb-1">Phone / WhatsApp</label><div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-muted" /><input type="tel" value={form.clientPhone} onChange={(e) => setForm({ ...form, clientPhone: e.target.value })} className={inp + ' pl-9'} /></div></div>
                </div>

                {/* Section: Project details */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest border-b border-navy-600/20 pb-1">Project Details</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs text-text-muted mb-1">Service Title</label><input type="text" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className={inp} /></div>
                    <div><label className="block text-xs text-text-muted mb-1">Category</label><input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inp} /></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div><label className="block text-xs text-text-muted mb-1">Status</label><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as typeof statusOptions[number] })} className={inp + ' appearance-none'}>{statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
                    <div><label className="block text-xs text-text-muted mb-1">Deadline</label><input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={inp} /></div>
                    <div><label className="block text-xs text-text-muted mb-1">Budget</label><input type="text" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className={inp} /></div>
                  </div>
                  <div><label className="block text-xs text-text-muted mb-1">Assigned Staff</label><input type="text" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className={inp} /></div>
                  <div><label className="block text-xs text-text-muted mb-1">Project Details</label><textarea value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} rows={3} className={inp + ' resize-none'} /></div>
                  
                  {form.fileName && (
                    <div className="p-3 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-between">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <FileVideo className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-xs text-text-primary truncate">{form.fileName}</span>
                      </div>
                      <a href={form.fileAttachment} download={form.fileName} className="text-[10px] font-bold text-primary hover:text-primary-light flex items-center gap-1 shrink-0"><ExternalLink className="w-3 h-3" /> Download</a>
                    </div>
                  )}
                </div>

                {/* Section: Payment Info */}
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest border-b border-navy-600/20 pb-1">Payment Verification</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs text-text-muted mb-1">Transaction ID</label><p className="px-3 py-2.5 rounded-xl bg-navy-700/30 border border-navy-600/30 text-text-primary font-mono text-xs">{form.transactionId || 'None provided'}</p></div>
                    <div className="flex flex-col gap-2">
                      <label className="block text-xs text-text-muted">Payment Status</label>
                      <select 
                        value={form.paymentStatus} 
                        onChange={(e) => setForm({ ...form, paymentStatus: e.target.value as 'Unverified' | 'Verified' })}
                        className={inp + ' py-1.5'}
                      >
                        <option value="Unverified">Unverified</option>
                        <option value="Verified">Verified</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-text-muted mb-1">Payment Proof</label>
                    {form.paymentScreenshot ? (
                      <div className="relative group rounded-xl overflow-hidden border border-navy-600 max-h-40">
                        <img src={form.paymentScreenshot} alt="Proof" className="w-full object-contain bg-navy-900" />
                        <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer" onClick={() => window.open(form.paymentScreenshot)}>
                          <div className="flex items-center gap-2 bg-primary px-3 py-1.5 rounded-lg text-white text-xs font-bold">
                            <ImageIcon className="w-4 h-4" /> View Full Image
                          </div>
                        </div>
                      </div>
                    ) : <p className="text-xs text-text-muted italic">No screenshot uploaded</p>}
                  </div>
                </div>

                <button onClick={handleSave} className="w-full px-4 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"><Save className="w-4 h-4" />{editId ? 'Update Order Details' : 'Create Order'}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
