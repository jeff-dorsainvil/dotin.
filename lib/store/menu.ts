import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MenuState {
  isOpen: boolean;
  isHabitsCollapsed: {
    daily: boolean;
    weekly: boolean;
  };
  toggle: () => void;
  close: () => void;
  open: () => void;
  toggleHabitsCollapse: (type: "daily" | "weekly") => void;
}

// Initialize with isOpen=true for desktop and persist the state
export const useMenuStore = create<MenuState>()(
  persist(
    (set) => ({
      isOpen: true, // Default to open for desktop
      isHabitsCollapsed: {
        daily: false,
        weekly: false,
      },
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),
      close: () => set({ isOpen: false }),
      open: () => set({ isOpen: true }),
      toggleHabitsCollapse: (type) =>
        set((state) => ({
          isHabitsCollapsed: {
            ...state.isHabitsCollapsed,
            [type]: !state.isHabitsCollapsed[type],
          },
        })),
    }),
    {
      name: "dotin-menu-storage",
    }
  )
);
