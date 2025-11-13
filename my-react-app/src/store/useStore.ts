import {create} from 'zustand';

interface Film {
    filmId: string;
  }
  
  interface Store {
    favorites: Film[];
    setFavorites: (films: Film[]) => void;
  }

  export const useStore = create<Store>((set) => ({
    favorites: [],
    setFavorites: (films) => set({ favorites: films }),
  }));
