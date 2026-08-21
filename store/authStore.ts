import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type UserType = "customer" | "barber" | null;
export type AuthUser = {
  id: string;
  name: string;
  phone: string;
  image?: string;
  address: string;
  city: string;
  userType: UserType;
  preferredService?: "haircut" | "beard" | "combo";
};

type AuthState = {
  user: AuthUser | null;
  userType: UserType;
  isOnboarded: boolean;
  hasSeenOnboarding: boolean;
  setUser: (u: AuthUser | null) => void;
  setUserType: (t: UserType) => void;
  setOnboarded: (v: boolean) => void;
  setHasSeenOnboarding: (v: boolean) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  userType: null,
  isOnboarded: false,
  hasSeenOnboarding: false,
  setUser: (user) => {
    set({ user, isOnboarded: !!user });
    if (user) AsyncStorage.setItem("trimly_user", JSON.stringify(user));
    else AsyncStorage.removeItem("trimly_user");
  },
  setUserType: (userType) => {
    set({ userType });
    if (userType) AsyncStorage.setItem("trimly_userType", userType);
  },
  setOnboarded: (isOnboarded) => set({ isOnboarded }),
  setHasSeenOnboarding: (hasSeenOnboarding) => {
    set({ hasSeenOnboarding });
    AsyncStorage.setItem("trimly_seenOnboarding", String(hasSeenOnboarding));
  },
  logout: () => {
    set({ user: null, isOnboarded: false });
    AsyncStorage.removeItem("trimly_user");
    AsyncStorage.removeItem("trimly_seenOnboarding");
  },
  hydrate: async () => {
    const [u, t, seen] = await Promise.all([
      AsyncStorage.getItem("trimly_user"),
      AsyncStorage.getItem("trimly_userType"),
      AsyncStorage.getItem("trimly_seenOnboarding"),
    ]);
    if (u) set({ user: JSON.parse(u), isOnboarded: true });
    if (t) set({ userType: t as UserType });
    if (seen) set({ hasSeenOnboarding: seen === "true" });
  },
}));
