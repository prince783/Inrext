"use client";
import React, { createContext } from "react";

export const AuthContext = createContext<any>({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async () => {},
  logout: () => {},
  register: async () => {},
  error: "",
  setError: () => {},
});
