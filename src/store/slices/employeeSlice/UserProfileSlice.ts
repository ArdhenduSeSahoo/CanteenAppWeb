import { createSlice } from "@reduxjs/toolkit";
import type {
  EmployeeProfile,
  LoginResponse,
} from "../../../models/EmployeeProfile";
import { isTokenExpired } from "../../../lib/jwtUtils";
import {
  deleteCookie,
  getCookie,
  setCookie,
} from "../../../lib/CookiesHealper";

export interface UserProfileState {
  profile: EmployeeProfile | null;
  success: boolean | false;
  expiresAt: string | null;
  message: string | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Rehydrate from cookies on app start
const savedToken = getCookie("auth_token");
const savedProfile = getCookie("auth_profile");

const initState: UserProfileState = {
  profile: savedProfile ? (JSON.parse(savedProfile) as EmployeeProfile) : null,
  token: savedToken ?? null,
  isAuthenticated: savedToken && !isTokenExpired(savedToken) ? true : false,
  isLoading: false,
  error: null,
  success: savedToken && !isTokenExpired(savedToken) ? true : false,
  expiresAt: null,
  message: null,
};

const userProfileSlice = createSlice({
  name: "UserProfileSlice",
  initialState: initState,
  reducers: {
    login: (
      state,
      action: {
        payload: {
          username: string;
          password: string;
        };
      }
    ) => {
      void action.payload;
      // state.isLoading = true;
      // state.error = null;
      return {
        ...state,
        isLoading: true,
        error: null,
        profile: null,
        token: null,
      };
    },
    loginFromPortal: (
      state,
      action: {
        payload: {
          portal_token: string;
        };
      }
    ) => {
      void action.payload;
      //state.isLoading = true;
      //state.error = null;
      return {
        ...state,
        isLoading: true,
        error: null,
        message: null,
        success: false,
        expiresAt: null,
      };
    },
    loginSuccess: (state, action: { payload: LoginResponse }) => {
      // state.isLoading = false;
      // state.isAuthenticated = true;
      // state.token = action.payload.token;
      // state.profile = action.payload.employee || null;
      // state.error = null;
      if (action.payload.employee) {
        setCookie("auth_profile", JSON.stringify(action.payload.employee), 1);
      }
      if (action.payload.token) {
        setCookie("auth_token", action.payload.token, 1);
      }
      return {
        ...state,
        isLoading: false,
        isAuthenticated: action.payload.success,
        token: action.payload.token,
        success: action.payload.success,
        expiresAt: action.payload.expiresAt,
        message: action.payload.message,
        profile: {
          ...state.profile,
          ...action.payload.employee,
        },
        error: null,
      };
    },
    loginError: (state, action: { payload: string }) => {
      // state.isLoading = false;
      // state.isAuthenticated = false;
      // state.error = action.payload;
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,

        error: action.payload,
        token: null,
        profile: null,
      };
    },
    logout: (state) => {
      // state.isAuthenticated = false;
      // state.token = null;
      // state.profile = null;
      // state.error = null;
      deleteCookie("auth_token");
      deleteCookie("auth_profile");

      return {
        ...state,
        isAuthenticated: false,
        token: null,
        profile: null,
        error: null,
      };
    },
  },
});

export default userProfileSlice.reducer;
export const { login, loginFromPortal, loginSuccess, loginError, logout } =
  userProfileSlice.actions;
