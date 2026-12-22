
import { create } from 'zustand';

interface UIStore {
  isSidebarOpen: boolean;
  isAddTaskModalOpen: boolean;
  editingTaskId: string | null;
  deletingTaskId: string | null;

  toggleSidebar: () => void;

  openAddTaskModal: () => void;
  closeAddTaskModal: () => void;

  openEditTaskModal: (taskId: string) => void;
  closeEditTaskModal: () => void;

  openDeleteConfirmation: (taskId: string) => void;
  closeDeleteConfirmation: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isSidebarOpen: true,
  isAddTaskModalOpen: false,
  editingTaskId: null,
  deletingTaskId: null,

  toggleSidebar: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),

  openAddTaskModal: () =>
    set({ isAddTaskModalOpen: true }),

  closeAddTaskModal: () =>
    set({ isAddTaskModalOpen: false }),

  openEditTaskModal: (taskId) =>
    set({ editingTaskId: taskId }),

  closeEditTaskModal: () =>
    set({ editingTaskId: null }),

  openDeleteConfirmation: (taskId) =>
    set({ deletingTaskId: taskId }),

  closeDeleteConfirmation: () =>
    set({ deletingTaskId: null }),
}));
