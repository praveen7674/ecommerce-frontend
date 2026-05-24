import { create } from 'zustand';

export const useUiStore = create((set) => ({
  sidebarOpen: false,
  filtersOpen: true,
  recentlyViewed: [],

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleFilters: () =>
    set((state) => ({
      filtersOpen: !state.filtersOpen,
    })),

  addRecentlyViewed: (product) =>
    set((state) => {
      const filtered = state.recentlyViewed.filter((p) => p.id !== product.id);
      return { recentlyViewed: [product, ...filtered].slice(0, 10) };
    }),
}));
