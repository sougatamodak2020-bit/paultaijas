import { useState } from 'react';
import { Package, Truck, CheckCircle, XCircle, Clock, ChevronRight } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import BackButton from '@/components/ui/BackButton';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion } from 'motion/react';

interface Order {
  id: string;
  order_number: string;
  created_at: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items_count: number;
}

const STATUS_META: Record<Order['status'], { color: string; icon: React.ReactNode; label: string }> = {
  pending:    { color:'#C8922A', icon:<Clock size={16} />,        label:'Packing'    },
  processing: { color:'#60A5FA', icon:<Package size={16} />,     label:'Prepping' },
  shipped:    { color:'#A78BFA', icon:<Truck size={16} />,   label:'On the way'    },
  delivered:  { color:'#1FB805', icon:<CheckCircle size={16} />, label:'Delivered'  },
  cancelled:  { color:'#E05A3A', icon:<XCircle size={16} />,     label:'Cancelled'  },
};

interface OrdersViewProps {
  onBack: () => void;
  onHome: () => void;
}

export default function OrdersView({ onBack, onHome }: OrdersViewProps) {
  const { user } = useAuthStore();
  const [filter, setFilter] = useState('all');

  // Mock orders
  const orders: Order[] = [
    {
      id: 'o1',
      order_number: 'PT-9921',
      created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      status: 'shipped',
      total: 1250000,
      items_count: 3
    },
    {
      id: 'o2',
      order_number: 'PT-8812',
      created_at: new Date(Date.now() - 86400000 * 15).toISOString(),
      status: 'delivered',
      total: 450000,
      items_count: 1
    }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-kansa-50 pt-24 pb-40">
      <div className="max-w-7xl mx-auto px-8 lg:px-24">
        
        {/* Navigation */}
        <div className="flex flex-wrap items-center gap-8 py-12 border-b border-rajat-200 mb-16">
           <BackButton onClick={onBack} label="Back to Profile" />
           <Breadcrumb items={[
             { label: 'Home', onClick: onHome },
             { label: 'Profile', onClick: onBack },
             { label: 'My Orders' }
           ]} />
        </div>

        <div className="max-w-4xl">
           <div className="mb-12 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-tamra-600">Account</p>
              <h1 className="font-display text-5xl font-bold tracking-tighter leading-none">
                 Order History<span className="text-tamra-600">.</span>
              </h1>
              <p className="font-serif italic text-lg text-kansa-900/40">Keep track of everything you have bought from us.</p>
           </div>

           {/* Filter Pills */}
           <div className="flex gap-4 mb-12">
              {['all', 'pending', 'delivered', 'cancelled'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-2 rounded-full font-display text-[10px] uppercase tracking-widest font-bold transition-all border ${
                    filter === f ? 'bg-kansa-900 border-kansa-900 text-white' : 'border-rajat-200 text-kansa-900/40 hover:border-kansa-900 hover:text-kansa-900'
                  }`}
                >
                  {f}
                </button>
              ))}
           </div>

           <div className="space-y-6">
              {orders.map((order, idx) => {
                const meta = STATUS_META[order.status];
                return (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={order.id} 
                    className="p-8 bg-white border border-rajat-200 group hover:border-tamra-600 transition-all flex flex-wrap justify-between items-center gap-8"
                  >
                    <div className="space-y-4 flex-1 min-w-[280px]">
                       <div className="flex items-center gap-6">
                          <h3 className="font-mono text-xl font-bold text-kansa-900">{order.order_number}</h3>
                          <div className="px-4 py-1.5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest font-bold" style={{ backgroundColor: `${meta.color}10`, color: meta.color }}>
                             {meta.icon}
                             {meta.label}
                          </div>
                       </div>
                       <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">
                          Ordered on: {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                       </p>
                       <p className="text-sm font-serif italic opacity-60">Package of {order.items_count} items</p>
                    </div>

                    <div className="flex items-center gap-12">
                       <div className="text-right">
                          <p className="font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">Total Price</p>
                          <p className="font-mono text-2xl font-bold text-kansa-900">₹{(order.total / 100).toLocaleString('en-IN')}</p>
                       </div>
                       <button className="w-12 h-12 rounded-full border border-rajat-200 flex items-center justify-center group-hover:bg-tamra-600 group-hover:text-white group-hover:border-tamra-600 transition-all">
                          <ChevronRight size={18} />
                       </button>
                    </div>
                  </motion.div>
                );
              })}
           </div>

           {orders.length === 0 && (
             <div className="py-40 border border-dashed border-rajat-200 text-center space-y-6">
                <Package className="mx-auto opacity-20" size={64} />
                <p className="font-serif italic text-2xl opacity-40">No historical acquisitions found in your lineage.</p>
                <button 
                  onClick={onHome}
                  className="text-[10px] uppercase tracking-widest font-bold border-b border-kansa-900 pb-1 hover:text-tamra-600 transition-colors"
                >
                   Begin your collection
                </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
