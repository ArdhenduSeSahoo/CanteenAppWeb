import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HomePageLoader from "../components/loader/homePageLoader";
import { UtensilsCrossed } from "lucide-react";
import { useLocation } from "wouter";
import {
  useAppDispatchUserProfile,
  useAppSelectorUserProfile,
} from "../store/hooks/UserProfileHooks";
import {
  loginFromPortal,
  logout,
} from "../store/slices/employeeSlice/UserProfileSlice";
import { PageRoutesURL } from "../constants/page-routes";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { success } from "zod/v4-mini";

function getQueryParam(name: string): string | null {
  return new URLSearchParams(window.location.search).get(name);
}

export default function LoginFromPortal() {
  const [shaking, setShaking] = useState(false);
  const shakeMotion = shaking
    ? { opacity: 1, y: 0, scale: 1, x: [0, -10, 10, -8, 8, -4, 4, 0] }
    : { opacity: 1, y: 0, scale: 1, x: 0 };

  const dispatch = useAppDispatchUserProfile();
  const { isAuthenticated, error, token, profile, message } =
    useAppSelectorUserProfile(selectUserProfile);
  const [, setLocation] = useLocation();

  // Dispatch loginFromPortal once on mount
  useEffect(() => {
    // const t = setTimeout(() => {
    //   if (token) {
    //     //console.log(token);
    //     dispatch(loginFromPortal({ portal_token: token }));
    //   } else {
    //     setShaking(true);
    //   }
    // }, 100);
    // return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const loadData = async () => {
      try {
        const token = getQueryParam("portal_token");
        dispatch(loginFromPortal({ portal_token: token ?? "" }));
      } catch (error) {
        console.log(error);
      }
    };
    loadData();
  }, []);

  // Navigate to login-loader once authenticated
  useEffect(() => {
    //console.log(error);
    if (error || message) {
      // const t = setTimeout(() => setShaking(true), 0);
      // return () => clearTimeout(t);
      dispatch(logout());
      //setLocation(PageRoutesURL.EssplHomePage);
      window.location.replace(PageRoutesURL.EconnectHomePage);
    } else if (isAuthenticated && token && profile) {
      setLocation(PageRoutesURL.LOGIN_LOADER);
    } else if (!success) {
      dispatch(logout());
      window.location.replace(PageRoutesURL.EconnectHomePage);
      //setLocation(PageRoutesURL.EssplHomePage);
    }
  }, [isAuthenticated, token, profile, error, message]);

  // Shake on error
  // useEffect(() => {}, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-50 via-white to-amber-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4">
      {/* Decorative blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-orange-200/40 dark:bg-orange-900/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-amber-200/40 dark:bg-amber-900/20 blur-3xl" />
      </div>

      <motion.div
        key={"idle"}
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

            {error ? (
              <p className="mt-4 text-sm text-red-500 font-semibold text-center">
                {error}
              </p>
            ) : (
              <div className="mt-72">
                <HomePageLoader />
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
