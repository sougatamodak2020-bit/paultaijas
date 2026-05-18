import { create } from 'zustand';

interface UIStore {
  searchOpen: boolean;
  mobileMenuOpen: boolean;
  toast: { message: string, visible: boolean } | null;
  toggleSearch: () => void;
  toggleMobileMenu: () => void;
  showToast: (message: string) => void;
  hideToast: () => void;
  closeAll: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  searchOpen: false,
  mobileMenuOpen: false,
  toast: null,
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  showToast: (message) => {
    set({ toast: { message, visible: true } });
    setTimeout(() => {
      set({ toast: null });
    }, 3000);
  },
  hideToast: () => set({ toast: null }),
  closeAll: () => set({ searchOpen: false, mobileMenuOpen: false }),
}));
