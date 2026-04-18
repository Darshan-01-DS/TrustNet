import { create } from 'zustand'

interface UIState {
  isSidebarOpen: boolean
  isAIPanelOpen: boolean
  toggleSidebar: () => void
  toggleAIPanel: () => void
  closeSidebar: () => void
  closeAIPanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  isAIPanelOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleAIPanel: () => set((state) => ({ isAIPanelOpen: !state.isAIPanelOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  closeAIPanel: () => set({ isAIPanelOpen: false }),
}))
