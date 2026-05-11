import create from 'zustand';

const useStore = create((set) => ({
  // Auth
  user: null,
  token: null,
  isLoggedIn: false,

  setUser: (user) => set({ user, isLoggedIn: !!user }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, token: null, isLoggedIn: false }),

  // Dark mode
  darkMode: localStorage.getItem('darkMode') === 'true',
  toggleDarkMode: () => set((state) => {
    const newDarkMode = !state.darkMode;
    localStorage.setItem('darkMode', newDarkMode);
    return { darkMode: newDarkMode };
  }),

  // Notifications
  notifications: [],
  addNotification: (notification) => set((state) => ({
    notifications: [...state.notifications, notification]
  })),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),

  // Dashboard data
  dashboardData: null,
  setDashboardData: (data) => set({ dashboardData: data }),

  // Scales
  scales: [],
  setScales: (scales) => set({ scales }),

  // Cleaning records
  cleaningRecords: [],
  setCleaningRecords: (records) => set({ cleaningRecords: records })
}));

export default useStore;
