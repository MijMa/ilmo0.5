import { create } from 'zustand'


 interface ToggleAddSubfieldsState {
    enabled: boolean;
    fieldorder: number | null;
    toggle: () => void;
    setOrder: (n: number) => void;
}


export const useToggleAddSubfieldsStore = create<ToggleAddSubfieldsState>(set => ({
  enabled: false,
  toggle: () => set(s => ({ enabled: !s.enabled })),
  fieldorder: null,
  setOrder: (n: number) => set(() => ({ fieldorder: n })),
}));
