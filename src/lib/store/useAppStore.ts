import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Notification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timestamp: number;
}

interface AppState {
    // UI state
    sidebarOpen: boolean;
    theme: 'light' | 'dark';

    // Active tracking
    activeJobId: string | null;

    // Notifications
    notifications: Notification[];

    // User preferences
    preferences: {
        defaultDuration: number;
        autoRefresh: boolean;
        resultsView: 'grid' | 'list';
    };

    // Actions
    setSidebarOpen: (open: boolean) => void;
    setTheme: (theme: 'light' | 'dark') => void;
    setActiveJobId: (jobId: string | null) => void;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
    removeNotification: (id: string) => void;
    clearNotifications: () => void;
    setPreferences: (preferences: Partial<AppState['preferences']>) => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            // Initial state
            sidebarOpen: true,
            theme: 'light',
            activeJobId: null,
            notifications: [],
            preferences: {
                defaultDuration: 3600, // 1 hour
                autoRefresh: true,
                resultsView: 'grid',
            },

            // Actions
            setSidebarOpen: (open) => set({ sidebarOpen: open }),

            setTheme: (theme) => set({ theme }),

            setActiveJobId: (jobId) => set({ activeJobId: jobId }),

            addNotification: (notification) =>
                set((state) => ({
                    notifications: [
                        ...state.notifications,
                        {
                            ...notification,
                            id: `notif-${Date.now()}`,
                            timestamp: Date.now(),
                        },
                    ],
                })),

            removeNotification: (id) =>
                set((state) => ({
                    notifications: state.notifications.filter((n) => n.id !== id),
                })),

            clearNotifications: () => set({ notifications: [] }),

            setPreferences: (newPreferences) =>
                set((state) => ({
                    preferences: { ...state.preferences, ...newPreferences },
                })),
        }),
        {
            name: 'vilutra-app-storage',
            partialize: (state) => ({
                theme: state.theme,
                preferences: state.preferences,
            }),
        }
    )
);
