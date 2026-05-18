import { useState, useRef } from 'react';
import { Camera, Upload, X, Save, MapPin, Package, Heart, Settings, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { motion } from 'motion/react';

interface ProfileViewProps {
  onNavigate: (view: 'orders' | 'wishlist' | 'addresses' | 'settings') => void;
  onHome: () => void;
}

export default function ProfileView({ onNavigate, onHome }: ProfileViewProps) {
  const { user, setUser, logout } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    avatar_url: user?.avatar_url || '',
  });

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'error', text: 'Please use an image file' });
      return;
    }
    setUploadingAvatar(true);
    // Mock upload
    setTimeout(() => {
      const url = URL.createObjectURL(file);
      setFormData({ ...formData, avatar_url: url });
      setUploadingAvatar(false);
      setMessage({ type: 'success', text: 'Photo updated' });
    }, 1000);
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setLoading(true);
    setMessage(null);

    // Mock save
    setTimeout(() => {
      setUser({ ...user, full_name: formData.full_name, phone: formData.phone, avatar_url: formData.avatar_url });
      setEditing(false);
      setLoading(false);
      setMessage({ type: 'success', text: 'Profile saved successfully' });
    }, 800);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-kansa-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-8 lg:px-24">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-16 border-b border-rajat-200 pb-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-tamra-600 mb-4">My Account</p>
            <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold tracking-tighter leading-none">
              Your Details<span className="text-tamra-600">.</span>
            </h1>
          </div>
          <button
            onClick={() => { logout(); onHome(); }}
            className="flex items-center gap-3 px-8 py-4 border border-ember-600/20 text-ember-600 font-display text-[10px] uppercase tracking-widest font-bold hover:bg-ember-600 hover:text-white transition-all"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 mb-12 border ${message.type === 'success' ? 'bg-peetal-400/10 border-peetal-400 text-kansa-900' : 'bg-ember-600/10 border-ember-600 text-ember-600'} flex justify-between items-center`}
          >
            <span className="font-mono text-xs uppercase tracking-wider font-bold">{message.text}</span>
            <button onClick={() => setMessage(null)}><X size={16} /></button>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            <div className="bg-white border border-rajat-200 p-12 space-y-12 shadow-sm">
              <div className="flex flex-wrap gap-12">
                {/* Avatar */}
                <div className="relative group">
                  <div className="w-40 h-40 bg-kansa-900 flex items-center justify-center overflow-hidden border-4 border-peetal-400">
                    {formData.avatar_url ? (
                      <img src={formData.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-5xl font-display font-bold text-peetal-400">{user.full_name?.charAt(0)}</span>
                    )}
                    <div className="absolute inset-0 bg-kansa-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                       <Camera className="text-peetal-400" size={32} />
                    </div>
                  </div>
                  <input ref={fileInputRef} type="file" className="hidden" onChange={handleAvatarChange} />
                  <p className="text-[10px] uppercase tracking-widest font-bold text-center mt-3 opacity-40">Change Photo</p>
                </div>

                <div className="flex-1 min-w-[280px] space-y-8">
                   <div className="space-y-2">
                      <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Full Name</label>
                      <input 
                        type="text"
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        disabled={!editing}
                        className="w-full bg-transparent border-b border-rajat-200 py-3 font-display text-2xl font-bold focus:border-tamra-600 outline-none transition-colors disabled:opacity-60"
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Phone Number</label>
                      <input 
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!editing}
                        placeholder="+91"
                        className="w-full bg-transparent border-b border-rajat-200 py-3 font-mono text-lg focus:border-tamra-600 outline-none transition-colors disabled:opacity-60"
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Email address</label>
                      <div className="py-3 font-mono text-lg opacity-40 underline">{user.email}</div>
                   </div>

                   <div className="pt-8">
                      {editing ? (
                        <div className="flex gap-4">
                          <button onClick={handleSaveProfile} disabled={loading} className="liquid-button px-12 py-4 flex items-center gap-3">
                             <Save size={14} />
                             {loading ? 'Saving...' : 'Save Details'}
                          </button>
                          <button onClick={() => setEditing(false)} className="px-8 py-4 border border-rajat-200 font-display text-[10px] uppercase font-bold tracking-widest">Cancel</button>
                        </div>
                      ) : (
                        <button onClick={() => setEditing(true)} className="liquid-button px-12 py-4 flex items-center gap-3">
                           <Settings size={14} />
                           Edit Profile
                        </button>
                      )}
                   </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <button onClick={() => onNavigate('orders')} className="p-10 border border-rajat-200 bg-white hover:border-tamra-600 transition-all text-left group">
                  <div className="w-12 h-12 bg-kansa-50 flex items-center justify-center text-tamra-600 mb-6 group-hover:bg-tamra-600 group-hover:text-white transition-colors">
                     <Package size={20} />
                  </div>
                  <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-2">My Orders</h3>
                  <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">See all your previous buys</p>
               </button>

               <button onClick={() => onNavigate('wishlist')} className="p-10 border border-rajat-200 bg-white hover:border-tamra-600 transition-all text-left group">
                  <div className="w-12 h-12 bg-kansa-50 flex items-center justify-center text-tamra-600 mb-6 group-hover:bg-tamra-600 group-hover:text-white transition-colors">
                     <Heart size={20} />
                  </div>
                  <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-2">Wishlist</h3>
                  <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">Items you like for later</p>
               </button>

               <button onClick={() => onNavigate('addresses')} className="p-10 border border-rajat-200 bg-white hover:border-tamra-600 transition-all text-left group">
                  <div className="w-12 h-12 bg-kansa-50 flex items-center justify-center text-tamra-600 mb-6 group-hover:bg-tamra-600 group-hover:text-white transition-colors">
                     <MapPin size={20} />
                  </div>
                  <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-2">Delivery Address</h3>
                  <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest">Manage your shipping address</p>
               </button>

               <div className="p-10 border border-rajat-200 bg-kansa-900 text-kansa-50">
                   <h3 className="font-display font-bold text-lg uppercase tracking-tight mb-2">Member Since</h3>
                   <p className="font-mono text-[10px] opacity-40 uppercase tracking-widest mb-8">{new Date(user.created_at).getFullYear()}</p>
                   <div className="flex items-center gap-2 text-peetal-400 font-mono text-xs font-bold uppercase tracking-widest">
                      <div className="w-2 h-2 rounded-full bg-peetal-400 animate-pulse" />
                      Active Member
                   </div>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-12">
             <div className="p-10 bg-tamra-600 text-white space-y-6">
                <h3 className="font-display font-bold text-xl uppercase tracking-tighter">Need Help?</h3>
                <p className="text-sm opacity-80 leading-relaxed font-light italic font-serif">
                  "Our team is ready to help you with any questions. Please message us for any bulk orders."
                </p>
                <button className="w-full py-4 border border-white/20 font-display text-[10px] uppercase font-bold tracking-widest hover:bg-white hover:text-tamra-600 transition-all">Message Us</button>
             </div>
             
             <div className="space-y-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40">Legal Stuff</h4>
                <div className="space-y-4">
                   {['Privacy Policy', 'Terms of Use', 'Returns Policy'].map(item => (
                     <button key={item} className="flex items-center justify-between w-full py-4 border-b border-rajat-200 group">
                        <span className="font-display text-[10px] uppercase font-bold tracking-widest group-hover:text-tamra-600 transition-colors">{item}</span>
                        <X size={14} className="rotate-45 opacity-20 group-hover:opacity-100 transition-opacity" />
                     </button>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
