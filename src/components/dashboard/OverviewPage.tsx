import { motion } from 'framer-motion';
import { ShoppingCart, MessageSquare, DollarSign, Clock, TrendingUp, BarChart3, PieChart, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

export default function OverviewPage() {
  const { user } = useAuth();
  const store = useStore();

  // Calculate Revenue
  const totalRevenue = store.orders
    .filter(o => o.paymentStatus === 'Verified' || o.status === 'Completed')
    .reduce((t, o) => t + parseInt(o.budget.replace(/[^0-9]/g, '') || '0'), 0);
  
  const pendingRevenue = store.orders
    .filter(o => o.paymentStatus === 'Unverified')
    .reduce((t, o) => t + parseInt(o.budget.replace(/[^0-9]/g, '') || '0'), 0);

  const stats = [
    { label: 'Total Orders', value: store.orders.length, icon: ShoppingCart, color: 'from-blue-500 to-cyan-400', change: '+12%' },
    { label: 'Verified Revenue', value: '$' + totalRevenue.toLocaleString(), icon: DollarSign, color: 'from-emerald-500 to-teal-400', change: '+18%' },
    { label: 'Unverified Revenue', value: '$' + pendingRevenue.toLocaleString(), icon: Clock, color: 'from-orange-500 to-yellow-500', change: 'Action Required' },
    { label: 'Active Messages', value: store.unreadCount, icon: MessageSquare, color: 'from-purple-500 to-pink-500', change: 'Recent' },
  ];

  const categoryBreakdown = store.orders.reduce((acc, o) => {
    acc[o.category] = (acc[o.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusColors = { Pending: 'bg-yellow-500/20 text-yellow-400', 'In Progress': 'bg-blue-500/20 text-blue-400', Completed: 'bg-green-500/20 text-green-400', Cancelled: 'bg-red-500/20 text-red-400' };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-heading font-extrabold text-text-primary">
          Welcome back, <span className="gradient-text">{user?.displayName}</span>
        </h2>
        <p className="text-text-muted mt-1">Here's your studio's performance overview.</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl bg-navy-800 border border-navy-600/30 p-5">
            <div className="flex items-start justify-between">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-lg shadow-navy-900/50`}>
                <s.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1"><TrendingUp className="w-3 h-3" />{s.change}</span>
            </div>
            <p className="text-2xl font-heading font-extrabold text-text-primary mt-4">{s.value}</p>
            <p className="text-xs text-text-muted mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Service Breakdown */}
        <div className="lg:col-span-1 rounded-2xl bg-navy-800 border border-navy-600/30 p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-heading font-bold text-text-primary">Service Popularity</h3>
          </div>
          <div className="space-y-4">
            {Object.entries(categoryBreakdown).length > 0 ? Object.entries(categoryBreakdown).map(([cat, count]) => (
              <div key={cat} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">{cat}</span>
                  <span className="text-text-primary font-bold">{count}</span>
                </div>
                <div className="h-1.5 w-full bg-navy-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(count / store.orders.length) * 100}%` }} />
                </div>
              </div>
            )) : <p className="text-xs text-text-muted py-4 text-center">No data yet</p>}
          </div>
        </div>

        {/* Revenue Progress */}
        <div className="lg:col-span-2 rounded-2xl bg-navy-800 border border-navy-600/30 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-heading font-bold text-text-primary">Monthly Revenue Verification</h3>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span className="text-[10px] text-text-muted">Verified</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-orange-500" /><span className="text-[10px] text-text-muted">Pending</span></div>
            </div>
          </div>
          <div className="flex items-end gap-2 h-40">
             {/* Mock chart bars */}
             {[40, 65, 30, 85, 45, 90, totalRevenue > 0 ? 100 : 0].map((h, i) => (
               <div key={i} className="flex-1 flex flex-col justify-end gap-1">
                 <div className="w-full bg-orange-500/20 rounded-t-sm" style={{ height: `${h * 0.2}%` }} />
                 <div className="w-full bg-emerald-500 rounded-t-sm" style={{ height: `${h * 0.8}%` }} />
                 <span className="text-[8px] text-center text-text-muted mt-1 uppercase">{['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'][i]}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="rounded-2xl bg-navy-800 border border-navy-600/30 overflow-hidden">
        <div className="px-6 py-4 border-b border-navy-600/30 flex items-center justify-between">
          <h3 className="text-sm font-heading font-bold text-text-primary">Verification Queue</h3>
          <span className="text-[10px] font-bold text-primary-light uppercase tracking-widest">{store.orders.filter(o => o.paymentStatus === 'Unverified').length} Unverified Payments</span>
        </div>
        <div className="divide-y divide-navy-600/20">
          {store.orders.filter(o => o.paymentStatus === 'Unverified').length > 0 ? store.orders.filter(o => o.paymentStatus === 'Unverified').slice(0, 5).map((order) => (
            <div key={order.id} className="px-6 py-4 flex items-center gap-4 hover:bg-navy-700/10 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{order.clientName}</p>
                <p className="text-[10px] text-text-muted font-mono mt-0.5 uppercase tracking-tighter">TXID: {order.transactionId}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-text-primary">{order.budget}</p>
                <p className={`text-[10px] font-bold ${statusColors[order.status]}`}>{order.status}</p>
              </div>
              <div className="w-px h-8 bg-navy-600/30 mx-2" />
              <button 
                onClick={() => store.updateOrder(order.id, { paymentStatus: 'Verified' })}
                className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all group"
                title="Quick Verify"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          )) : <div className="py-12 text-center text-text-muted text-xs">All payments verified ✓</div>}
        </div>
      </div>
    </div>
  );
}
