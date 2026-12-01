import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Lock, User, Eye, EyeOff, Loader } from "lucide-react";
import {
  useAppDispatchUserProfile,
  useAppSelectorUserProfile,
} from "../store/hooks/UserProfileHooks";
import { login, logout } from "../store/slices/employeeSlice/UserProfileSlice";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useLocation } from "wouter";
import { PageRoutesURL } from "../constants/page-routes";

import { getCookie } from "../lib/CookiesHealper";
import { toast, ToastContainer } from "react-toastify";
import LoginErrorMessagaComp from "../components/LoginErrorMessagaComp";

export default function LoginPage() {
  const dispatch = useAppDispatchUserProfile();
  const {
    isLoading,
    error: authError,
    token,
    isAuthenticated,
    profile,
    message,
    success,
  } = useAppSelectorUserProfile(selectUserProfile);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [shaking, setShaking] = useState(false);
  //  const [loadingApi, setLoadingApi] = useState(false);
  //const [apiError, setApiError] = useState("");
  const [, setLocation] = useLocation();
  const shakeMotion = shaking
    ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -8, 8, -4, 4, 0] }
    : { opacity: 1, y: 0, scale: 1, x: 0 };

  // function checkauth() {
  //   //setLocation(PageRoutesURL.LOGIN_LOADER);
  //   if (!isLoading && !authError && token && isAuthenticated) {
  //     setLocation(PageRoutesURL.LOGIN_LOADER);
  //   }
  // }
  // setTimeout(() => {
  //   //dispatch(logout());
  //   checkauth();
  // }, 100);
  useEffect(() => {
    // setTimeout(() => {
    //console.log("Logingout from effect");
    //dispatch(logout());
    //   //checkauth();
    // }, 50);
  }, []);

  useEffect(() => {
    // setTimeout(() => {
    //   dispatch(logout());
    //   //checkauth();
    // }, 50);
    //delay(350);
    if (!isLoading && !authError && token && isAuthenticated) {
      setLocation(PageRoutesURL.LOGIN_LOADER);
      //console.log("Go to loader");
      //console.log(profile);
    } else {
      const authToken = getCookie("auth_token");

      if (!authToken || !authToken.trim()) {
        //console.log("Logout dispatch");
        toast.error(message || "Authentication failed. Please log in again.");
        dispatch(logout());
      }
    }
  }, [isAuthenticated, token, profile, authError, message]);
  // if (!success) {
  //   setLoadingApi(false);
  //   setShaking(true);

  // }
  useEffect(() => {
    if (message) {
      //setShaking(true);
      //setLoadingApi(false);
      //toast.error(message);
    }
  }, []);
  useEffect(() => {
    if (message) {
      //setShaking(true);
      //setLoadingApi(false);
      toast.error(message);
    }
  }, [message]);
  async function handleSubmit(e: FormEvent) {
    if (!username && !username.trim() && !password && !password.trim()) return;
    e.preventDefault();
    //setShaking(true);
    //setLoadingApi(true);
    dispatch(login({ username: username.trim(), password }));

    // const resp = await Api_Post_Call(ApiEndpoints.Login, {
    //   employeeID: username.trim(),
    //   password: password,
    // });
    // console.log(resp);
    // if (isAxiosResponse(resp)) {
    //   const data: LoginResponse = resp.data;
    //   if (data.success) {
    //     // Persist token and profile to localStorage (expiry is decoded from JWT)
    //     //localStorage.setItem("auth_token", data.token);
    //     //localStorage.setItem("auth_profile", JSON.stringify(data.employee));
    //     setCookie("auth_token", data.token);
    //     setCookie("auth_profile", JSON.stringify(data.employee));
    //     //loginSuccess(data);
    //     setTimeout(() => {
    //       toast.success("Login successful!");
    //       dispatch(loginSuccess(data));
    //     }, 50);
    //     setTimeout(() => {
    //       setLocation(PageRoutesURL.LOGIN_LOADER);
    //     }, 200);
    //   } else {
    //     //yield put(loginError(data.message ?? "Login failed"));
    //     setTimeout(() => {
    //       toast.error(data.message ?? "Login failed");
    //     }, 100);
    //   }
    // } else if (isAxiosError(resp)) {
    //   //yield put(loginError(resp.message ?? "Login failed"));
    //   setTimeout(() => {
    //     toast.error(resp.message ?? "Login failed");
    //   }, 100);
    // }
    //setLoadingApi(false);
    //setShaking(false);
    //    setLocation(PageRoutesURL.LOGIN_LOADER);
    // setTimeout(() => {
    //   checkauth();
    // }, 100);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-50 via-white to-amber-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4">
      {/* Decorative blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-200/40 dark:bg-orange-900/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-amber-200/40 dark:bg-amber-900/20 blur-3xl" />
      </div>

      <motion.div
        key={authError ?? "idle"}
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={shakeMotion}
        transition={
          shaking
            ? { duration: 0.45 }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
        onAnimationComplete={() => setShaking(false)}
        className="relative w-full max-w-sm"
      >
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-orange-100/60 dark:shadow-black/40 border border-orange-100 dark:border-gray-700 p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.1,
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              className="w-16 h-16 bg-linear-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-300/50 dark:shadow-orange-900/40 mb-4"
            >
              <UtensilsCrossed className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              <span className="text-orange-500">ESSPL</span> Canteen
            </h1>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Sign in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  autoComplete="username"
                  required
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/60 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-300 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/60 text-gray-900 dark:text-gray-100 text-sm placeholder-gray-300 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition"
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {/* {authError && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-500 font-medium text-center"
              >
                {authError}
              </motion.p>
            )} */}
            <LoginErrorMessagaComp />
            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 w-full py-3 bg-linear-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 disabled:opacity-60 text-white font-bold rounded-xl shadow-md shadow-orange-200 dark:shadow-orange-900/30 transition-all duration-200 text-sm"
            >
              {isLoading ? "Signing in…" : "Sign In"}{" "}
              {isLoading && (
                <Loader className="w-4 h-4 inline-block ml-2 animate-spin" />
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>
      <ToastContainer />
    </div>
  );
}
