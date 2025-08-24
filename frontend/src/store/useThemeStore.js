import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("chat-theme") || "abyss",
  setTheme: (theme) => {
    console.log("*******************")
    console.log("*******************")
    console.log(theme)
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));