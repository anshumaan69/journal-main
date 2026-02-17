import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    onboardingCompleted: boolean;
    goalsSet: boolean;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    // Track verification status for new users (UI state)
    googleVerified: boolean;
    phoneVerified: boolean;
    accessToken?: string;
}

interface UserState {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
    login: (userData: Partial<User>, token?: string) => void;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
    completeOnboarding: () => void;
    setGoals: () => void;
    _hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            token: null,
            _hasHydrated: false,
            setHasHydrated: (state) => set({ _hasHydrated: state }),
            login: (userData, token) =>
                set((state) => ({
                    user: { ...state.user, ...userData } as User,
                    isAuthenticated: true,
                    token: token || null,
                })),
            logout: () => {
                // Clear state
                set({ user: null, isAuthenticated: false, token: null });

                // Clear cookie and redirect
                if (typeof window !== 'undefined') {
                    import('js-cookie').then(Cookies => {
                        Cookies.default.remove('auth_token');
                        window.location.href = '/';
                    });
                }
            },
            updateUser: (userData) =>
                set((state) => ({
                    user: { ...state.user, ...userData } as User,
                })),
            completeOnboarding: () =>
                set((state) => ({
                    user: state.user ? { ...state.user, onboardingCompleted: true } : null,
                })),
            setGoals: () =>
                set((state) => ({
                    user: state.user ? { ...state.user, goalsSet: true } : null,
                })),
        }),
        {
            name: 'journal-user-storage',
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
            partialize: (state) => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                token: state.token,
            }),
        }
    )
);
