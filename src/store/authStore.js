import { create } from 'zustand';

const useAuthStore = create((set) => ({
  isAuthenticated: false,
  user: null,

  login: (userData = { name: 'John Doe', maskedVid: '**** **** 3456' }) =>
    set({ isAuthenticated: true, user: userData }),

  logout: () =>
    set({ isAuthenticated: false, user: null }),
}));

export default useAuthStore;
