import { create } from "zustand";

/**
 * Global client-only UI state.
 *
 * Rule of thumb:
 *  - Server data (balances, transactions)  -> TanStack Query
 *  - UI state shared across components     -> Zustand (here)
 *  - Local component state                 -> useState
 * Never put tokens or secrets in a store — stores are readable from JS.
 */
type UIState = {
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
};

export const useUIStore = create<UIState>()((set) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
