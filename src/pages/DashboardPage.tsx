import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";

import {
  UtensilsCrossed,
  TrendingUp,
  Star,
  Clock,
  Utensils,
} from "lucide-react";
import { PageRoutesURL } from "../constants/page-routes";
import { Api_Get_Call } from "../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../constants/api";
import type { DashboardPageModel } from "../models/ItemDetails";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";

/* ── Today's menu config ─────────────────────────────────────── */
interface MealConfig {
  id: number;
  label: string;
  emoji: string;
  href: string;
  bookingTime: string;
  timing: string;
  accent: string; // border + title colour
  badgeBg: string; // booking-time badge bg
  badgeText: string; // booking-time badge text
  iconBg: string; // emoji circle bg
}

const MEAL_CONFIGS: MealConfig[] = [
  {
    id: 1,
    label: "Breakfast",
    emoji: "🍳",
    href: PageRoutesURL.BREAKFAST,
    bookingTime: "Before 8:00 AM (Today)",
    timing: "08:30 AM - 11:00 AM",
    accent: "border-amber-300 dark:border-amber-700",
    badgeBg: "bg-amber-100 dark:bg-amber-900/40",
    badgeText: "text-amber-700 dark:text-amber-300",
    iconBg: "bg-amber-100 dark:bg-amber-900/40",
  },
  {
    id: 2,
    label: "Lunch",
    emoji: "🥘",
    href: PageRoutesURL.LUNCH,
    bookingTime: "Before 11:00 AM (Today)",
    timing: "12:30 PM - 02:30 PM",
    accent: "border-orange-300 dark:border-orange-700",
    badgeBg: "bg-orange-100 dark:bg-orange-900/40",
    badgeText: "text-orange-700 dark:text-orange-300",
    iconBg: "bg-orange-100 dark:bg-orange-900/40",
  },
  {
    id: 3,
    label: "Snacks",
    emoji: "🍟",
    href: PageRoutesURL.SNACKS,
    bookingTime: "Before 4:00 PM (Today)",
    timing: "04:30 PM - 07:30 PM",
    accent: "border-yellow-300 dark:border-yellow-700",
    badgeBg: "bg-yellow-100 dark:bg-yellow-900/40",
    badgeText: "text-yellow-700 dark:text-yellow-400",
    iconBg: "bg-yellow-100 dark:bg-yellow-900/40",
  },
  {
    id: 4,
    label: "Dinner",
    emoji: "🌙",
    href: PageRoutesURL.DINNER,
    bookingTime: "Before 5:00 PM (Today)",
    timing: "06:30 PM - 08:00 PM",
    accent: "border-indigo-300 dark:border-indigo-700",
    badgeBg: "bg-indigo-100 dark:bg-indigo-900/40",
    badgeText: "text-indigo-700 dark:text-indigo-300",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/40",
  },
];

/* ── Meal card skeleton ──────────────────────────────────────── */
function MealCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-4 animate-pulse">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-9 h-9 rounded-xl bg-gray-200 dark:bg-gray-700" />
        <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
      <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded mb-3" />
      <div className="space-y-1.5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-3 bg-gray-100 dark:bg-gray-700/60 rounded"
            style={{ width: `${70 + i * 8}%` }}
          />
        ))}
      </div>
      <div className="mt-3 h-3 w-36 bg-gray-100 dark:bg-gray-700/60 rounded" />
    </div>
  );
}

/* ── Single meal card ────────────────────────────────────────── */
function MealCard({
  config,
  foods,
  index,
}: {
  config: MealConfig;
  foods: string[];
  index: number;
}) {
  const names = foods.join(", ");
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -3, scale: 1.01 }}
      className={`bg-white dark:bg-gray-800 rounded-2xl border-2 ${config.accent} shadow-sm p-4 flex flex-col gap-2.5 cursor-pointer`}
    >
      <Link href={config.href}>
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <div
            className={`w-9 h-9 rounded-xl ${config.iconBg} flex items-center justify-center text-xl shrink-0`}
          >
            {config.emoji}
          </div>
          <h3 className={`text-base font-extrabold ${config.badgeText}`}>
            {config.label}
          </h3>
          <span
            className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${config.badgeBg} ${config.badgeText}`}
          >
            {foods.length} items
          </span>
        </div>

        {/* Booking time */}
        <div
          className={`flex items-center gap-1.5 text-xs font-bold ${config.badgeText}`}
        >
          <Utensils className="w-3.5 h-3.5 shrink-0" />
          Booking Time: {config.bookingTime}
        </div>

        {/* Food names */}
        {foods.length > 0 ? (
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
            {names}
          </p>
        ) : (
          <p className="text-sm text-gray-400 dark:text-gray-500 italic">
            No items scheduled today.
          </p>
        )}

        {/* Timing */}
        <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 font-medium mt-auto pt-1 border-t border-gray-100 dark:border-gray-700">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          Timing : {config.timing}
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Today's Menu section ────────────────────────────────────── */
function TodayMenuSection({
  data,
  loading,
}: {
  data: DashboardPageModel | null;
  loading: boolean;
}) {
  const mealFoods: Record<number, string[]> = {
    1: data?.breakfastFoods ?? [],
    2: data?.lunchFoods ?? [],
    3: data?.snacksFoods ?? [],
    4: data?.dinnerFoods ?? [],
  };

  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">🍽</span>
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          Today's Menu
        </h2>
        <span className="ml-auto text-xs text-gray-400 dark:text-gray-500 font-medium">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? MEAL_CONFIGS.map((m) => <MealCardSkeleton key={m.id} />)
          : MEAL_CONFIGS.map((m, i) => (
              <MealCard
                key={m.id}
                config={m}
                foods={mealFoods[m.id] ?? []}
                index={i}
              />
            ))}
      </div>
    </section>
  );
}

const categories = [
  {
    key: PageRoutesURL.BREAKFAST,
    label: "Breakfast",
    emoji: "🌅",
    light: "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100",
    dark: "dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400 dark:hover:bg-amber-900/30",
  },
  {
    key: PageRoutesURL.LUNCH,
    label: "Lunch",
    emoji: "☀️",
    light: "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100",
    dark: "dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-400 dark:hover:bg-orange-900/30",
  },
  {
    key: PageRoutesURL.SNACKS,
    label: "Snacks",
    emoji: "🍟",
    light: "bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100",
    dark: "dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400 dark:hover:bg-yellow-900/30",
  },
  {
    key: PageRoutesURL.DINNER,
    label: "Dinner",
    emoji: "🌙",
    light: "bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100",
    dark: "dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400 dark:hover:bg-indigo-900/30",
  },
];

//const topRated = [...menuItems].sort((a, b) => b.rating - a.rating).slice(0, 4);

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [dashData, setDashData] = useState<DashboardPageModel | null>(null);
  const [dashLoading, setDashLoading] = useState(true);
  const { profile } = useAppSelectorUserProfile(selectUserProfile);

  useEffect(() => {
    let cancelled = false;
    Api_Get_Call(ApiEndpoints.GetDashboardData, {
      userId: profile?.id ?? 0, // TODO: get from profile
    })
      .then((res) => {
        if (!cancelled && res?.data) {
          setDashData(res.data as DashboardPageModel);
        }
      })
      .catch(() => {
        /* silently ignore */
      })
      .finally(() => {
        if (!cancelled) {
          setDashLoading(false);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* <DateStrip /> */}

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-linear-to-br from-orange-400 via-orange-500 to-orange-600 text-white p-6 flex items-center justify-between relative overflow-hidden hidden"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-8 right-24 w-24 h-24 bg-white/10 rounded-full" />
          <div className="absolute top-4 right-40 w-10 h-10 bg-white/10 rounded-full" />
          <div className="relative">
            <p className="text-orange-100 text-sm font-medium">Welcome back!</p>
            <h1 className="text-2xl font-bold mt-1">
              What would you like to eat today?
            </h1>
            <p className="text-orange-100 text-sm mt-1">
              {10} items available across all menus
            </p>
          </div>
          <div className="hidden sm:block relative">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <UtensilsCrossed
                style={{ width: 32, height: 32 }}
                className="text-white"
              />
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid-cols-3 gap-4 hidden">
          {[
            { value: 0, label: "Items in Cart" },
            { value: `₹0`, label: "Cart Value" },
            { value: 0, label: "Total Orders" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.1 + i * 0.07,
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-orange-50 dark:border-gray-700 shadow-sm text-center"
            >
              {loading ? (
                <>
                  <div className="skeleton h-7 w-12 rounded-lg mx-auto" />
                  <div className="skeleton h-3 w-20 rounded-lg mx-auto mt-2" />
                </>
              ) : (
                <>
                  <p className="text-2xl font-bold text-orange-500">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                    {stat.label}
                  </p>
                </>
              )}
            </motion.div>
          ))}
        </div>

        {/* Category Quick Nav */}
        <section>
          {/* <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-3">
            Browse by Category
          </h2> */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat, i) => (
              <Link key={cat.key} href={`${cat.key}`}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + i * 0.07,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className={`border rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-colors ${cat.light} ${cat.dark}`}
                >
                  <span className="text-3xl">{cat.emoji}</span>
                  <span className="font-semibold text-sm">{cat.label}</span>
                  {/* <span className="text-xs opacity-70">{10} items</span> */}
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
        {/* Today's Menu */}
        <TodayMenuSection data={dashData} loading={dashLoading} />

        {/* Today's Quote */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl bg-linear-to-br from-orange-50 to-amber-50 dark:from-gray-800 dark:to-gray-700 border border-orange-100 dark:border-gray-600 p-6 overflow-hidden"
        >
          {/* decorative quote mark */}
          <span className="absolute -top-4 -left-2 text-[8rem] leading-none text-orange-200 dark:text-gray-600 font-serif select-none pointer-events-none">
            "
          </span>
          <div className="relative">
            <p className=" text-xs font-bold text-orange-500 dark:text-orange-400 tracking-wide uppercase">
              Quote of the Day
            </p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 leading-relaxed italic">
              People tell you the world looks a certain way. Parents tell you
              how to think. Schools tell you how to think. TV. Religion. And
              then at a certain point, if you're lucky, you realize you can make
              up your own mind. Nobody sets the rules but you. You can design
              your own life.
            </p>
            <p className="mt-3 text-xs font-bold text-orange-500 dark:text-orange-400 tracking-wide uppercase">
              — Carrie Ann Moss
            </p>
          </div>
        </motion.section>

        {/* Top Rated */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Top Rated Today
            </h2>
            <span className="ml-1 flex items-center gap-0.5 text-xs text-amber-600 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />{" "}
              Most loved
            </span>
          </div>
          {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <MenuItemCardSkeleton key={i} />
                ))
              : topRated.map((item, i) => (
                  <MenuItemCard key={item.id} item={item} index={i} />
                ))}
          </div> */}
        </section>
      </div>
    </div>
  );
}
