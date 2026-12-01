import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import type {
  WeeklyFoodListsItemDialogModel,
  WeeklyFoodListsItem,
  FoodsItem,
} from "../../models/VenderModel/OrderReportModels";
import { Api_Get_Call } from "../../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../constants/api";

// Helper for meal sections
const MEAL_LABELS = [
  {
    key: "breakfastFoods",
    label: "Breakfast",
    color: "bg-amber-400",
    text: "text-amber-600 dark:text-amber-400",
  },
  {
    key: "lunchFoods",
    label: "Lunch",
    color: "bg-orange-400",
    text: "text-orange-600 dark:text-orange-400",
  },
  {
    key: "snacksFoods",
    label: "Snacks",
    color: "bg-yellow-400",
    text: "text-yellow-600 dark:text-yellow-500",
  },
  {
    key: "dinnerFoods",
    label: "Dinner",
    color: "bg-indigo-400",
    text: "text-indigo-600 dark:text-indigo-400",
  },
  {
    key: "quickFoods",
    label: "Quick",
    color: "bg-green-400",
    text: "text-green-600 dark:text-green-400",
  },
];

function DayCard({ day, index }: { day: WeeklyFoodListsItem; index: number }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden"
    >
      <button
        onClick={() => setCollapsed((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-3.5 border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50/60 dark:hover:bg-gray-700/40 transition-colors"
      >
        <h3 className="text-base font-extrabold text-gray-900 dark:text-gray-100">
          {day.dayOfWeek}
        </h3>
        {collapsed ? (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 space-y-4">
              {MEAL_LABELS.map(({ key, label, color, text }) => {
                const foods = (day as any)[key] as FoodsItem[];
                if (!foods || foods.length === 0) return null;
                return (
                  <div key={key}>
                    <div className="flex items-center gap-1.5 mb-2">
                      <span
                        className={`w-2 h-2 rounded-full ${color} shrink-0`}
                      />
                      <span className={`text-xs font-bold ${text}`}>
                        {label}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {foods.map((item) => (
                        <div
                          key={item.foodID}
                          className="flex items-baseline justify-between gap-3 group"
                        >
                          <span className="text-sm text-gray-700 dark:text-gray-200 leading-snug truncate">
                            {item.foodName}
                          </span>
                          <span className="text-sm font-bold text-orange-500 dark:text-orange-400 whitespace-nowrap shrink-0">
                            ₹{item.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Skeleton loader component
function PageSkeleton() {
  return (
    <div className="space-y-8">
      {[1, 2].map((w) => (
        <div key={w}>
          <div className="flex items-center gap-3 mb-4 animate-pulse">
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[1, 2, 3, 4].map((d) => (
              <div
                key={d}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden animate-pulse"
              >
                <div className="px-5 py-3.5 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center">
                  <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
                <div className="px-5 py-4 space-y-4">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="space-y-2">
                      <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex justify-between">
                          <div className="h-3 w-40 bg-gray-100 dark:bg-gray-700/60 rounded" />
                          <div className="h-3 w-12 bg-gray-100 dark:bg-gray-700/60 rounded" />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function VendorFoodMenu() {
  const [data, setData] = useState<WeeklyFoodListsItemDialogModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openWeeks, setOpenWeeks] = useState<Record<string, boolean>>({});
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchMenu = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await Api_Get_Call(ApiEndpoints.FoodMenuList, {});
      if (res?.data) {
        setData(res.data as WeeklyFoodListsItemDialogModel);
        setLoading(false);
      } else {
        setData(null);
        setError("No menu data received.");
        setLoading(false);
      }
    } catch {
      setError("Failed to load the menu. Please try again.");
    } finally {
      //setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => fetchMenu(), 100);
    return () => clearTimeout(t);
  }, [fetchMenu, refreshKey]);

  const weekBlocks = [
    {
      label: "Week 1",
      days: data?.weekly1_FoodLists,
      weekDate: data?.week1StartDate + " - " + data?.week1EndDate,
    },
    {
      label: "Week 2",
      days: data?.weekly2_FoodLists,
      weekDate: data?.week2StartDate + " - " + data?.week2EndDate,
    },
    {
      label: "Week 3",
      days: data?.weekly3_FoodLists,
      weekDate: data?.week3StartDate + " - " + data?.week3EndDate,
    },
    {
      label: "Week 4",
      days: data?.weekly4_FoodLists,
      weekDate: data?.week4StartDate + " - " + data?.week4EndDate,
    },
    {
      label: "Week 5",
      days: data?.weekly5_FoodLists,
      weekDate: data?.week5StartDate + " - " + data?.week5EndDate,
    },
  ].filter((w) => Array.isArray(w.days) && w.days.length > 0);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-center mb-7"
      >
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-tight">
          🍽 Weekly Food Menu
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
          Note: Food items are scheduled based on their availability during the
          month.
        </p>
      </motion.div>
      {/* Loading skeleton */}
      {loading && <PageSkeleton />}
      {/* Error or no data */}
      {!loading && (error || weekBlocks.length === 0) && (
        <div className="text-center py-20 text-gray-400 dark:text-gray-500 text-sm">
          {error ? error : "No data found."}
        </div>
      )}
      {/* Weeks from API */}
      {!loading && !error && weekBlocks.length > 0 && (
        <div className="space-y-8">
          {weekBlocks.map((week, wi) => (
            <motion.div
              key={week.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: wi * 0.1, duration: 0.35 }}
            >
              <button
                onClick={() =>
                  setOpenWeeks((prev) => ({
                    ...prev,
                    [week.label]: !prev[week.label],
                  }))
                }
                className="flex items-center gap-3 w-full mb-4 group"
              >
                <span className="text-sm font-extrabold text-gray-700 dark:text-gray-200 whitespace-nowrap">
                  {week.label}
                </span>

                <span className="text-sm text-gray-700 dark:text-gray-200 whitespace-nowrap">
                  {week.weekDate}
                </span>
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                {openWeeks[week.label] ? (
                  <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                )}
              </button>
              <AnimatePresence initial={false}>
                {openWeeks[week.label] !== false && (
                  <motion.div
                    key={week.label + "-body"}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {week.days &&
                        week.days.map(
                          (day: WeeklyFoodListsItem, di: number) => (
                            <DayCard key={day.dayOfWeek} day={day} index={di} />
                          )
                        )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
