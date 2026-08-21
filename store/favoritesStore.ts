import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

type FavState = {
  ids: string[];
  toggle: (id: string) => void;
  isFav: (id: string) => boolean;
  hydrate: () => Promise<void>;
};

export const useFavoritesStore = create<FavState>((set, get) => ({
  ids: [],
  toggle: (id) => {
    const ids = get().ids.includes(id) ? get().ids.filter((x) => x !== id) : [...get().ids, id];
    set({ ids });
    AsyncStorage.setItem("trimly_favs", JSON.stringify(ids));
  },
  isFav: (id) => get().ids.includes(id),
  hydrate: async () => {
    const raw = await AsyncStorage.getItem("trimly_favs");
    if (raw) set({ ids: JSON.parse(raw) });
  },
}));
