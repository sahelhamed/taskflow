
import { create } from 'zustand';

interface UIStore {
  isSidebarOpen: boolean;
  isAddTaskModalOpen: boolean;

  toggleSidebar: () => void;
  openAddTaskModal: () => void;
  closeAddTaskModal: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isSidebarOpen: true,
  isAddTaskModalOpen: false,

  toggleSidebar: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),

  openAddTaskModal: () =>
    set({ isAddTaskModalOpen: true }),

  closeAddTaskModal: () =>
    set({ isAddTaskModalOpen: false }),
}));
