import React, { useEffect, useRef, useState } from "react";

import { Link, useRoute, useLocation } from "wouter";
import {
  ShoppingCart,
  ClipboardList,
  UtensilsCrossed,
  LayoutDashboard,
  Coffee,
  Utensils,
  Cookie,
  Moon,
  Sun,
  ChevronDown,
  LogOut,
  History,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useTheme } from "../context/ThemeContext";
import { useAppSelectorEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import { selectcartDetailShort_employee } from "../store/selectors/EmployeeItemDataSelector";
import { logout } from "../store/slices/employeeSlice/UserProfileSlice";
import { PageRoutesURL } from "../constants/page-routes";
import {
  Root as SwitchRoot,
  Thumb as SwitchThumb,
} from "@radix-ui/react-switch";
import {
  useAppDispatchUserProfile,
  useAppSelectorUserProfile,
} from "../store/hooks/UserProfileHooks";
import { selectUserProfile } from "../store/selectors/userProfileSelector";

const navLinks = [
  { label: "Dashboard", href: PageRoutesURL.DASHBOARD, Icon: LayoutDashboard },
  { label: "Breakfast", href: PageRoutesURL.BREAKFAST, Icon: Coffee },
  { label: "Lunch", href: PageRoutesURL.LUNCH, Icon: Utensils },
  { label: "Snacks", href: PageRoutesURL.SNACKS, Icon: Cookie },
  { label: "Dinner", href: PageRoutesURL.DINNER, Icon: Moon },
];

function DesktopNavItem({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
}) {
  const [active] = useRoute(href);
  return (
    <Link href={href}>
      <div className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl cursor-pointer select-none group">
        {active && (
          <motion.div
            layoutId="nav-active-pill"
            className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl shadow-md shadow-orange-200"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
        {!active && (
          <span className="absolute inset-0 rounded-xl bg-orange-50 dark:bg-orange-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
        )}
        <span className="relative flex items-center gap-1.5">
          <Icon
            className={`w-3.5 h-3.5 transition-colors duration-150 ${
              active
                ? "text-white"
                : "text-orange-400 group-hover:text-orange-500"
            }`}
          />
          <span
            className={`text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
              active
                ? "text-white"
                : "text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white"
            }`}
          >
            {label}
          </span>
        </span>
      </div>
    </Link>
  );
}

function MobileTabItem({
  href,
  label,
  Icon,
  badge,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
  badge?: number;
}) {
  const [active] = useRoute(href);
  return (
    <Link href={href}>
      <div className="relative flex flex-col items-center gap-0.5 px-2 py-1.5 cursor-pointer min-w-[56px]">
        {active && (
          <motion.div
            layoutId="mobile-tab-pill"
            className="absolute inset-0 bg-orange-50 dark:bg-orange-900/20 rounded-xl"
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
          />
        )}
        <span className="relative flex flex-col items-center gap-0.5">
          <span
            className={`relative p-1 rounded-lg transition-colors ${
              active ? "bg-orange-500 shadow shadow-orange-200" : ""
            }`}
          >
            <Icon
              className={`w-4.5 h-4.5 transition-colors ${
                active ? "text-white" : "text-gray-400"
              }`}
              style={{ width: 18, height: 18 }}
            />
            {badge && badge > 0 ? (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold min-w-[14px] h-[14px] rounded-full flex items-center justify-center px-0.5">
                {badge > 9 ? "9+" : badge}
              </span>
            ) : null}
          </span>
          <span
            className={`text-[10px] font-semibold transition-colors ${
              active ? "text-orange-500" : "text-gray-400"
            }`}
          >
            {label}
          </span>
        </span>
      </div>
    </Link>
  );
}

function UserMenu({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  const dispatch = useAppDispatchUserProfile();
  const { profile, isAuthenticated } =
    useAppSelectorUserProfile(selectUserProfile);
  const [open, setOpen] = useState(false);
  const [, setLocation] = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    dispatch(logout());
    //setLocation(PageRoutesURL.LOGIN);
  };

  function handelUserLogout() {
    setLocation(PageRoutesURL.LOGIN);
  }
  if (!isAuthenticated || !profile) {
    setTimeout(() => {
      handelUserLogout();
    }, 100);
    return null;
  }

  const initials = profile.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  return (
    <div ref={ref} className="relative">
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 pl-2.5 pr-2 py-1.5 rounded-xl bg-orange-50 dark:bg-gray-700/60 hover:bg-orange-100 dark:hover:bg-gray-700 transition-colors cursor-pointer border border-orange-100 dark:border-gray-600"
      >
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-white leading-none">
            {initials}
          </span>
        </div>
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 max-w-[80px] truncate">
          {profile.name.split(" ")[0]}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+8px)] w-52 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-xl shadow-gray-200/60 dark:shadow-black/40 overflow-hidden z-50"
          >
            {/* User info header */}
            <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-700">
              <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Signed in as
              </p>
              <p className="text-sm font-bold text-gray-800 dark:text-gray-100 mt-0.5 truncate">
                {profile.name}
              </p>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 truncate mt-0.5">
                {profile.email}
              </p>
              <p className="text-[10px] text-orange-400 font-semibold mt-1">
                ID: {profile.employeeID}
              </p>
            </div>

            {/* Dark mode toggle */}
            <div className="w-full flex items-center justify-between gap-2.5 px-4 py-3 text-sm text-gray-600 dark:text-gray-300 font-medium border-b border-gray-50 dark:border-gray-700">
              <span className="flex items-center gap-2.5">
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                {isDark ? "Light Mode" : "Dark Mode"}
              </span>
              <SwitchRoot
                checked={isDark}
                onCheckedChange={toggle}
                className="w-8 h-4 rounded-full bg-gray-200 data-[state=checked]:bg-orange-400 transition-colors relative outline-none cursor-pointer"
              >
                <SwitchThumb className="block w-3 h-3 rounded-full bg-white shadow translate-x-0.5 data-[state=checked]:translate-x-[18px] transition-transform" />
              </SwitchRoot>
            </div>

            {/* <div className="w-full flex items-center justify-between gap-2.5 px-4 py-3 text-sm text-gray-600 dark:text-gray-300 font-medium border-b border-gray-50 dark:border-gray-700">
              <span className="flex items-center gap-2.5">
                <History className="w-5 h-5" />
                Order History
              </span>
            </div> */}

            <Link href={PageRoutesURL.ORDERSHistory}>
              <div
                className="w-full flex items-center px-4 py-3 gap-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium border-b border-gray-50 dark:border-gray-700"
                onClick={() => setOpen(false)}
              >
                <History className="w-4 h-4 font-medium" />
                Order History
              </div>
            </Link>

            {/* Logout */}
            <button
              onClick={() => handleLogout()}
              className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const [location] = useLocation();
  const onCart = location === PageRoutesURL.CART;
  const onOrders = location === PageRoutesURL.ORDERS;
  //const onHistory = location === PageRoutesURL.ORDERSHistory;
  const isLoginPage = location === PageRoutesURL.LOGIN;
  const cartDetailsShortSelector = useAppSelectorEmployeeDetails(
    selectcartDetailShort_employee
  );
  let total_count = 0;
  if (
    cartDetailsShortSelector.isLoading == false &&
    cartDetailsShortSelector.data
  ) {
    total_count = cartDetailsShortSelector.data.totalCartCount;
  }

  // ── LOGIN PAGE NAVBAR ─────────────────────────────
  if (isLoginPage) {
    return (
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
    );
  }

  return (
    <>
      {/* ── TOP BAR ─────────────────────────────────── */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50"
      >
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-orange-100/60 dark:border-gray-700/60 shadow-sm shadow-orange-50 dark:shadow-black/20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center h-[56px] gap-3">
              {/* Logo */}
              <Link href={PageRoutesURL.DASHBOARD}>
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center cursor-pointer shrink-0"
                >
                  {/* <div className="w-9 hidden h-9 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-200">
                    <UtensilsCrossed
                      style={{ width: 18, height: 18 }}
                      className="text-white hidden"
                    />
                  </div> */}
                  <img
                    className="h-10 w-40 object-fill"
                    src="../../public/logo3.png"
                    alt="Esspl"
                  />
                  {/* <span className="font-extrabold hidden text-gray-900 dark:text-white text-lg tracking-tight">
                    Canteen<span className="text-orange-500">Esspl</span>
                  </span> */}
                </motion.div>
              </Link>

              {/* Desktop nav links — hidden on mobile */}
              <div className="hidden lg:block w-px h-6 bg-orange-100 dark:bg-gray-700 shrink-0" />
              <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto flex-1 min-w-0 h-14">
                {navLinks.map(({ href, label, Icon }) => (
                  <DesktopNavItem
                    key={href}
                    href={href}
                    label={label}
                    Icon={Icon}
                  />
                ))}
              </nav>

              {/* Spacer on mobile */}
              <div className="flex-1 lg:hidden" />

              {/* Actions */}
              <div className="flex items-center gap-1.5 shrink-0">
                <Link href={PageRoutesURL.CART}>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className={`relative p-2.5 rounded-xl transition-colors ${
                      onCart
                        ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                        : "hover:bg-orange-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <AnimatePresence>
                      {total_count > 0 && (
                        <motion.span
                          key={total_count}
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.4, opacity: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 20,
                          }}
                          className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-0.5 shadow"
                        >
                          {total_count}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </Link>
                <>
                  <Link href={PageRoutesURL.ORDERS}>
                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      className={`p-2.5 rounded-xl transition-colors ${
                        onOrders
                          ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                          : "hover:bg-orange-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      <ClipboardList className="w-5 h-5" />
                    </motion.button>
                  </Link>
                </>
                {/* User menu */}
                <UserMenu isDark={isDark} toggle={toggle} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-transparent via-orange-300/60 dark:via-orange-700/40 to-transparent" />
      </motion.header>

      {/* ── MOBILE BOTTOM TAB BAR ───────────────────── */}
      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-orange-100 dark:border-gray-700 shadow-[0_-4px_20px_rgba(249,115,22,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.3)]"
      >
        <div className="flex items-center justify-around px-2 py-1.5">
          {navLinks.map(({ href, label, Icon }) => (
            <MobileTabItem key={href} href={href} label={label} Icon={Icon} />
          ))}
        </div>
        <div className="h-safe-area-inset-bottom" />
      </motion.nav>
    </>
  );
}
