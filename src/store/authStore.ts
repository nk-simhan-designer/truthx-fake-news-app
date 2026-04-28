import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  isVerified: boolean;
  following: number;
  followers: string;
  joined?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: 'u1',
    name: 'Alex Truth',
    username: 'alextruth',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    bio: 'Dedicated to fighting misinformation. TruthX Architect.',
    isVerified: true,
    following: 245,
    followers: '12.4K',
    joined: 'Jan 2026',
  },
  isAuthenticated: true, // Default to true for demo purposes
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  updateUser: (updates) => set((state) => ({ 
    user: state.user ? { ...state.user, ...updates } : null 
  })),
}));
