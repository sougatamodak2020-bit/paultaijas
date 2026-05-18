import { useState } from 'react';
import { MapPin, Plus, Edit2, Trash2, Home, Briefcase, X } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import BackButton from '@/components/ui/BackButton';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { motion, AnimatePresence } from 'motion/react';

interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  created_at: string;
}

interface AddressesViewProps {
  onBack: () => void;
  onHome: () => void;
}

export default function AddressesView({ onBack, onHome }: AddressesViewProps) {
  const { user } = useAuthStore();
  
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 'a1',
      type: 'home',
      full_name: 'Paul Taijas',
      phone: '+91 98765 43210',
      address_line1: '12, Heritage Lane',
      address_line2: 'Ballygunge',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700019',
      is_default: true,
      created_at: new Date().toISOString()
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Address>>({
    type: 'home',
    full_name: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pincode: '',
    is_default: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddress: Address = {
      ...formData as Address,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString()
    };
    setAddresses([...addresses, newAddress]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter(a => a.id !== id));
    }
  };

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
             { label: 'My Addresses' }
           ]} />
        </div>

        <div className="flex justify-between items-end mb-16">
           <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-tamra-600">Saved Places</p>
              <h1 className="font-display text-5xl font-bold tracking-tighter leading-none">
                 Your Addresses<span className="text-tamra-600">.</span>
              </h1>
              <p className="font-serif italic text-lg text-kansa-900/40">These are the places where we deliver your orders.</p>
           </div>
           {!showForm && (
             <button 
               onClick={() => setShowForm(true)}
               className="liquid-button px-8 py-4 flex items-center gap-3"
             >
                <Plus size={14} />
                <span className="font-display text-[10px] uppercase tracking-widest font-bold">Add Address</span>
             </button>
           )}
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-16"
            >
               <div className="bg-white border border-rajat-200 p-12 space-y-12">
                  <div className="flex justify-between items-center">
                    <h2 className="font-display text-2xl font-bold uppercase tracking-tight">New address details</h2>
                    <button onClick={() => setShowForm(false)}><X size={20} /></button>
                  </div>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Type of Place</label>
                        <select 
                          value={formData.type}
                          onChange={e => setFormData({...formData, type: e.target.value as any})}
                          className="w-full bg-transparent border-b border-rajat-200 py-3 font-display uppercase tracking-widest text-[11px] font-bold outline-none"
                        >
                           <option value="home">Home</option>
                           <option value="work">Office / Work</option>
                           <option value="other">Other</option>
                        </select>
                     </div>

                     <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Who is receiving it?</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Full Name"
                          value={formData.full_name}
                          onChange={e => setFormData({...formData, full_name: e.target.value})}
                          className="w-full bg-transparent border-b border-rajat-200 py-3 font-display font-bold outline-none" 
                        />
                     </div>

                     <div className="space-y-2 md:col-span-2">
                         <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Street Details</label>
                         <input 
                           type="text" 
                           required
                           placeholder="House Number / Street Name"
                           value={formData.address_line1}
                           onChange={e => setFormData({...formData, address_line1: e.target.value})}
                           className="w-full bg-transparent border-b border-rajat-200 py-3 font-serif italic outline-none mb-4" 
                         />
                         <input 
                           type="text" 
                           placeholder="Area Name / Landmark"
                           value={formData.address_line2}
                           onChange={e => setFormData({...formData, address_line2: e.target.value})}
                           className="w-full bg-transparent border-b border-rajat-200 py-3 font-serif italic outline-none" 
                         />
                      </div>

                      <div className="space-y-2">
                         <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">City and State</label>
                         <div className="flex gap-4">
                            <input 
                              type="text" 
                              required
                              placeholder="City"
                              value={formData.city}
                              onChange={e => setFormData({...formData, city: e.target.value})}
                              className="flex-1 bg-transparent border-b border-rajat-200 py-3 font-display font-bold outline-none" 
                            />
                            <input 
                              type="text" 
                              required
                              placeholder="State"
                              value={formData.state}
                              onChange={e => setFormData({...formData, state: e.target.value})}
                              className="flex-1 bg-transparent border-b border-rajat-200 py-3 font-display font-bold outline-none" 
                            />
                         </div>
                      </div>

                      <div className="space-y-2">
                         <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Pincode</label>
                         <input 
                           type="text" 
                           required
                           placeholder="6-digit Pincode"
                           value={formData.pincode}
                           onChange={e => setFormData({...formData, pincode: e.target.value})}
                           className="w-full bg-transparent border-b border-rajat-200 py-3 font-mono font-bold outline-none" 
                         />
                      </div>

                      <div className="md:col-span-2 pt-8">
                         <button type="submit" className="liquid-button px-16 py-4 font-display text-[10px] uppercase font-bold tracking-widest">Save Address</button>
                      </div>
                   </form>
                </div>
             </motion.div>
           )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           {addresses.map((address) => (
             <div 
               key={address.id} 
               className={`p-10 bg-white border ${address.is_default ? 'border-tamra-600' : 'border-rajat-200'} space-y-8 group transition-all`}
             >
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-kansa-900 text-peetal-400 flex items-center justify-center">
                         {address.type === 'home' ? <Home size={16} /> : <Briefcase size={16} />}
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-widest font-bold opacity-40">{address.type}</span>
                   </div>
                   {address.is_default && (
                     <span className="font-mono text-[8px] uppercase tracking-widest font-bold px-3 py-1 bg-tamra-600 text-white">Default</span>
                   )}
                </div>

                <div className="space-y-2">
                   <h3 className="font-display font-bold text-xl uppercase tracking-tight">{address.full_name}</h3>
                   <p className="font-mono text-xs opacity-60">{address.phone}</p>
                </div>

                <div className="space-y-1">
                   <p className="font-serif italic text-lg leading-relaxed">{address.address_line1}</p>
                   {address.address_line2 && <p className="font-serif italic text-lg leading-relaxed">{address.address_line2}</p>}
                   <p className="font-display font-bold text-[11px] uppercase tracking-widest pt-2">
                      {address.city}, {address.state} — {address.pincode}
                   </p>
                </div>

                <div className="flex gap-4 pt-4 border-t border-rajat-100">
                   <button className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 hover:text-tamra-600 transition-all">
                      <Edit2 size={12} />
                      Edit
                   </button>
                   <button 
                    onClick={() => handleDelete(address.id)}
                    className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 hover:text-ember-600 transition-all ml-auto"
                  >
                      <Trash2 size={12} />
                      Delete
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
