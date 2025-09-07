import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAuthStore = create((set) => ({
  authUser: null,
  isSigningUp: false,
  isLogingIn: false,
  isUpdatingProfile: false,
  isLogingOut: false,
  isCheckingAuth: true,
  isUpdatingProfile: false,
  onlineUsers: [],

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data });
    } catch (error) {
      console.log("Error in checkAuth :", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data });
      toast.success("Account created successfully");
    } catch (error) {
      toast.error(
        error?.response?.data.message || "Something went wrong during signup"
      );
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLogingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });
      toast.success("Loged In successfully");
    } catch (error) {
      toast.error(
        error?.response?.data.message || "Something went wrong during loggin in"
      );
    } finally {
      set({ isLogingIn: false });
    }
  },

  logout: async () => {
    try {
      const res = await axiosInstance.post("/auth/logout");
      set({ isLogingOut: true });
      toast.success("log out successfully");
      set({ authUser: null });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isLogingOut: false });
    }
  },
  updateprofile: async (data) => {
    set({ isUpdatingProfile: true });
    console.log(data)
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data });
      toast.success("Profile info updated successfully");
    } catch (error) {
      toast.error(
        error?.response?.data.message ||
        "Something went wrong during updating the profile"
      );
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
}));
