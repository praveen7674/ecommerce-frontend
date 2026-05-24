import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        if (get().items.some((i) => i.id === product.id)) return;
        set((state) => ({
          items: [
            ...state.items,
            {
              id: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              image: product.image,
            },
          ],
        }));
      },

      removeItem: (id) => {
        set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
      },

      toggleItem: (product) => {
        if (get().items.some((i) => i.id === product.id)) {
          get().removeItem(product.id);
        } else {
          get().addItem(product);
        }
      },

      isInWishlist: (id) => get().items.some((i) => i.id === id),
      clear: () => set({ items: [] }),
    }),
    { name: 'app-wishlist' }
  )
);
