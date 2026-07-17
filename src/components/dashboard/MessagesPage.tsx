import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Trash2, Mail, User, Briefcase, DollarSign, CheckCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function MessagesPage() {
  const { messages, unreadCount, markRead, markAllRead, deleteMessage, clearMessages } = useStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const fmt = (ts: number) => new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h2 className="text-xl font-heading font-bold text-text-primary">Messages {unreadCount > 0 && <span className="ml-2 px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">{unreadCount} new</span>}</h2></div>
        <div className="flex gap-2">
          {unreadCount > 0 && <button onClick={markAllRead} className="px-3 py-2 text-xs text-primary hover:text-primary-light flex items-center gap-1 transition-colors bg-primary/10 rounded-lg"><CheckCheck className="w-3 h-3" /> Mark all read</button>}
          {messages.length > 0 && <button onClick={() => { if (confirm('Delete all?')) clearMessages(); }} className="px-3 py-2 text-xs text-text-muted hover:text-red-400 flex items-center gap-1 transition-colors bg-navy-800 rounded-lg border border-navy-600/30"><Trash2 className="w-3 h-3" /> Clear</button>}
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-20"><MessageSquare className="w-10 h-10 text-text-muted mx-auto mb-4" /><p className="text-text-secondary font-semibold">No messages yet</p><p className="text-xs text-text-muted mt-1">Messages from the contact form appear here</p></div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <motion.div key={msg.id} layout className={`rounded-2xl border transition-all ${msg.read ? 'bg-navy-800 border-navy-600/20' : 'bg-primary/5 border-primary/20'}`}>
              <button onClick={() => { setExpandedId(expandedId === msg.id ? null : msg.id); if (!msg.read) markRead(msg.id); }} className="w-full p-4 flex items-start gap-3 text-left">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${msg.read ? 'bg-navy-700/50' : 'bg-primary/20'}`}><User className={`w-4 h-4 ${msg.read ? 'text-text-muted' : 'text-primary'}`} /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2"><p className={`text-sm font-semibold truncate ${msg.read ? 'text-text-secondary' : 'text-text-primary'}`}>{msg.name}</p>{!msg.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}</div>
                  <p className="text-xs text-text-muted truncate">{msg.email}</p>
                  <p className="text-xs text-text-muted mt-1 line-clamp-1">{msg.details}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] text-text-muted whitespace-nowrap">{fmt(msg.createdAt)}</span>
                  {expandedId === msg.id ? <ChevronUp className="w-3 h-3 text-text-muted" /> : <ChevronDown className="w-3 h-3 text-text-muted" />}
                </div>
              </button>
              <AnimatePresence>
                {expandedId === msg.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-4 pb-4 space-y-3 border-t border-navy-600/20 pt-3">
                      <div className="grid grid-cols-2 gap-3">
                        {msg.service && <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30"><Briefcase className="w-3.5 h-3.5 text-primary" /><div><p className="text-[10px] text-text-muted">Service</p><p className="text-xs font-semibold text-text-primary">{msg.service}</p></div></div>}
                        {msg.budget && <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-navy-700/30"><DollarSign className="w-3.5 h-3.5 text-primary" /><div><p className="text-[10px] text-text-muted">Budget</p><p className="text-xs font-semibold text-text-primary">{msg.budget}</p></div></div>}
                      </div>
                      <div className="px-3 py-3 rounded-lg bg-navy-700/30 text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">{msg.details}</div>
                      <div className="flex gap-2">
                        <a href={`mailto:${msg.email}?subject=Re: ${msg.service || 'Your inquiry'}`} className="flex-1 px-3 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary/20 transition-all"><Mail className="w-3 h-3" /> Reply</a>
                        <button onClick={() => { if (confirm('Delete?')) { deleteMessage(msg.id); setExpandedId(null); } }} className="px-3 py-2 bg-navy-700/50 border border-navy-600/50 rounded-lg text-text-muted text-xs hover:text-red-400 hover:border-red-500/30 transition-all flex items-center gap-1.5"><Trash2 className="w-3 h-3" /> Delete</button>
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
  );
}
