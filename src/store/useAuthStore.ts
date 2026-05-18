import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  created_at: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

// Mock user for development
const MOCK_USER: User = {
  id: 'u1',
  email: 'paultaijas@gmail.com',
  full_name: 'Paul Taijas',
  phone: '+91 98765 43210',
  created_at: new Date().toISOString(),
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: MOCK_USER, // Default to mock user for now as we don't have Supabase credentials yet
      loading: false,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'paul-taijas-auth',
    }
  )
);
