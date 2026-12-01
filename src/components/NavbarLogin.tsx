import { motion } from "framer-motion";
import { Moon, Sun, UtensilsCrossed } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function NavbarLogin() {
  const { isDark, toggle } = useTheme();
  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-orange-100/60 dark:border-gray-700/60 shadow-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-14">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-200">
                  <UtensilsCrossed
                    style={{ width: 18, height: 18 }}
                    className="text-white"
                  />
                </div>
                <span className="font-extrabold text-gray-900 dark:text-white text-lg tracking-tight">
                  Canteen<span className="text-orange-500">Go</span>
                </span>
              </div>

              {/* Dark mode toggle */}
              <button
                onClick={toggle}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-gray-700/60 transition-colors"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {isDark ? "Light Mode" : "Dark Mode"}
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="h-0.5 bg-gradient-to-r from-transparent via-orange-300/60 dark:via-orange-700/40 to-transparent" />
      </motion.header>
    </>
  );
}
