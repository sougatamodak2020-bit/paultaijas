import { create } from 'zustand';

type ForgeState = 'CLOSED' | 'REVEALING' | 'OPEN';

interface ForgeStore {
  state: ForgeState;
  setRevealing: () => void;
  setOpen: () => void;
}

export const useForgeStore = create<ForgeStore>((set) => ({
  state: 'CLOSED',
  setRevealing: () => set({ state: 'REVEALING' }),
  setOpen: () => set({ state: 'OPEN' }),
}));
