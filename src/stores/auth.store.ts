import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { queryClient } from '@/lib/queryClient';
import type { AdminAuthUser } from '@/types/admin.types';

interface AuthState {
  accessToken: string | null;
  user: AdminAuthUser | null;
  setSession: (payload: {
    accessToken: string;
    user: AdminAuthUser;
  }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      setSession: ({ accessToken, user }) =>
        set({ accessToken, user }),
      logout: () => {
        queryClient.clear();
        set({ accessToken: null, user: null });
      },
    }),
    {
      name: 'nutrai-admin-auth',
    },
  ),
);

