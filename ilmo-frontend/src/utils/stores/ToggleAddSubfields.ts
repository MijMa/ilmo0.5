import { create } from 'zustand'


 interface ToggleAddSubfieldsState {
    enabled: boolean;
    toggle: () => void;
    fieldorder: number | null; //Describes the currently selected component where to add subfield
    setOrder: (n: number) => void;
}

//This function was created to avoid enormous argument drill in formcreation subfield add buttons
// The buttons toggle when the user is adding a subfield
export const useToggleAddSubfieldsStore = create<ToggleAddSubfieldsState>(set => ({
  enabled: false,
  toggle: () => set(s => ({ enabled: !s.enabled })),
  fieldorder: null,
  setOrder: (n: number) => set(() => ({ fieldorder: n })),
}));
