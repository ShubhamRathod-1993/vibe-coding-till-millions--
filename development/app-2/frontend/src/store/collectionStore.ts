import { create } from 'zustand';

interface CollectionState {
  collections: any[];
  loading: boolean;
  error: string;
  fetchCollections: () => Promise<void>;
  createCollection: (collectionData: any) => Promise<void>;
}

export const useCollectionStore = create<CollectionState>((set) => ({
  collections: [],
  loading: false,
  error: '',
  fetchCollections: async () => {
    set({ loading: true });
    try {
      const res = await fetch('/api/collections');
      const data = await res.json();
      set({ collections: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch collections', loading: false });
    }
  },
  createCollection: async (collectionData) => {
    set({ loading: true });
    try {
      const res = await fetch('/api/collections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(collectionData),
      });
      const data = await res.json();
      set((state) => ({ collections: [...state.collections, data], loading: false }));
    } catch (error) {
      set({ error: 'Failed to create collection', loading: false });
    }
  },
}));