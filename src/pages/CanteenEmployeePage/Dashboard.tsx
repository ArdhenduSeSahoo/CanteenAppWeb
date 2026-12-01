import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  ClipboardList,
  TrendingUp,
  CalendarDays,
  ChefHat,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import {
  useAppDispatchCanteenDetails,
  useAppSelectorCanteenDetails,
} from "../../store/hooks/CanteenDataHooks";
import { getDashboardDetails } from "../../store/slices/VendorSlice/VendorDashboardSlice";
import type { OrderDateType } from "../../store/slices/VendorSlice/VendorDashboardSlice";
import { selectVendorDashboard } from "../../store/selectors/CanteenItemDataSelector";
import type { FoodOrdersItem } from "../../models/VenderModel/DashboardModel";

/* ── Category order table ────────────────────────────────────── */
interface CategoryGroup {
  name: string;
  emoji: string;
  items: FoodOrdersItem[];
}

function CategoryTable({ cat, index }: { cat: CategoryGroup; index: number }) {
  const catColors: Record<
    string,
    { header: string; badge: string; border: string }
  > = {
    Breakfast: {
      header:
        "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
      badge:
        "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
      border: "border-amber-200 dark:border-amber-800",
    },
    Lunch: {
      header:
        "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
      badge:
        "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
      border: "border-orange-200 dark:border-orange-800",
    },
    Snacks: {
      header:
        "bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
      badge:
        "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
      border: "border-yellow-200 dark:border-yellow-800",
    },
    Dinner: {
      header:
        "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
      badge:
        "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400",
      border: "border-indigo-200 dark:border-indigo-800",
    },
  };

  const c = catColors[cat.name] ?? catColors.Lunch;
  const totalQty = cat.items.reduce((s, i) => s + i.foodQuantity, 0);
  const totalCompleted = cat.items.reduce((s, i) => s + i.totalCompleted, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.18 + index * 0.08,
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`bg-white dark:bg-gray-800 rounded-2xl border ${c.border} shadow-sm overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`${c.header} border-b ${c.border} px-4 py-3 flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{cat.emoji}</span>
          <span className="font-extrabold text-sm text-gray-800 dark:text-gray-100">
            {cat.name}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.badge}`}
          >
            {cat.items.length} items
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span className="text-green-600 dark:text-green-400">
            {totalCompleted} done
          </span>
          <span>/ {totalQty} total</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-50 dark:border-gray-700">
              <th className="text-left px-4 py-2.5 text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                Date
              </th>
              <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                Food
              </th>
              <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                Qnt.
              </th>
              <th className="text-center px-3 py-2.5 text-[11px] font-bold text-green-500 uppercase tracking-wide">
                Com.
              </th>
              <th className="text-center px-3 py-2.5 text-[11px] font-bold text-red-400 uppercase tracking-wide">
                UnCom.
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
            {cat.items.map((item: FoodOrdersItem, i: number) => (
              <tr
                key={i}
                className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors"
              >
                <td className="px-4 py-2.5 text-[11px] text-gray-500 dark:text-gray-400 whitespace-nowrap font-medium">
                  {item.orderDate
                    ? new Date(item.orderDate).toLocaleDateString()
                    : "—"}
                </td>
                <td className="px-3 py-2.5 text-sm font-semibold text-gray-800 dark:text-gray-100">
                  {item.name}
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
                    {item.foodQuantity}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">
                    {item.totalCompleted}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-center">
                  <span
                    className={`text-sm font-bold ${
                      item.totalUnCompleted > 0
                        ? "text-red-500"
                        : "text-gray-400 dark:text-gray-600"
                    }`}
                  >
                    {item.totalUnCompleted}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

/* ── Skeleton loader ─────────────────────────────────────────── */
function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-gray-200 dark:bg-gray-700"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-48 rounded-2xl bg-gray-200 dark:bg-gray-700"
          />
        ))}
      </div>
    </div>
  );
}

/* ── Dashboard ───────────────────────────────────────────────── */
export default function CanteenDashboard() {
  const dispatch = useAppDispatchCanteenDetails();
  const { data, isLoading, error, selectedDateType } =
    useAppSelectorCanteenDetails(selectVendorDashboard);

  useEffect(() => {
    dispatch(getDashboardDetails(selectedDateType));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  const handleFilter = (type: OrderDateType) => {
    dispatch(getDashboardDetails(type));
  };

  const filterTabs: { label: string; value: OrderDateType }[] = [
    { label: "Today", value: 1 },
    { label: "Tomorrow", value: 2 },
    { label: "All Days", value: 3 },
  ];

  const todayTotal = data?.todaysTotalCount ?? 0;
  const todayCompleted = data?.todaysCompletedCount ?? 0;
  const todayUncompleted = data?.todaysUnCompletedCount ?? 0;
  const tomorrowTotal = data?.tomorrowCount ?? 0;
  const allOrdersTotal = data?.allCount ?? 0;

  const categories: CategoryGroup[] = [
    { name: "Breakfast", emoji: "🌅", items: data?.breakFastFoodOrders ?? [] },
    { name: "Lunch", emoji: "🍱", items: data?.lunchFoodOrders ?? [] },
    { name: "Snacks", emoji: "🥪", items: data?.snaksFoodOrders ?? [] },
    { name: "Dinner", emoji: "🌙", items: data?.dinnerFoodOrders ?? [] },
  ];

  return (
    <div className="pl-2 pr-2">
      {/* Page title + filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
            {data?.panelTitle ?? "Live overview of canteen orders"}
          </p>
        </div>
      </motion.div>

      {/* Error banner */}
      {error && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
          {error}
        </div>
      )}

      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* Stats strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
            {/* Today's Orders */}
            <div onClick={() => handleFilter(1)}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05,
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="relative bg-linear-to-br from-orange-500 to-orange-400 rounded-2xl px-5 py-4 cursor-pointer shadow-lg shadow-orange-200/60 dark:shadow-orange-900/40 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/10" />
                <div className="absolute -right-1 bottom-2 w-12 h-12 rounded-full bg-white/10" />
                <div className="flex items-start justify-between relative">
                  <div>
                    <p className="text-orange-100 text-xs font-semibold mb-1 flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5" /> Today's Orders
                    </p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-4xl font-extrabold text-white">
                        {todayTotal}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-white/90 text-sm font-bold">
                        {todayCompleted}
                      </span>
                      <span className="text-white/50 text-xs">|</span>
                      <span className="text-red-200 text-sm font-bold">
                        {todayUncompleted}
                      </span>
                    </div>
                    <p className="text-white/60 text-[10px] mt-0.5">
                      Completed | Pending
                    </p>
                  </div>
                  <div className="bg-white/20 rounded-xl p-2.5 mt-1">
                    <ChefHat className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
            {/* Tomorrow's */}
            <div onClick={() => handleFilter(2)}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1,
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="relative bg-linear-to-br from-amber-400 to-yellow-400 rounded-2xl px-5 py-4 shadow-lg shadow-amber-200/60 dark:shadow-amber-900/40 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/10" />
                <div className="absolute -right-1 bottom-2 w-12 h-12 rounded-full bg-white/10" />
                <div className="flex items-start justify-between relative">
                  <div>
                    <p className="text-amber-900/70 text-xs font-semibold mb-1 flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5" /> Tomorrow's
                    </p>
                    <span className="text-4xl font-extrabold text-white mt-1 block">
                      {tomorrowTotal}
                    </span>
                    <p className="text-white/60 text-[10px] mt-2">
                      Pre-booked orders
                    </p>
                  </div>
                  <div className="bg-white/20 rounded-xl p-2.5 mt-1">
                    <CalendarDays className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
            {/* All Orders */}
            <div onClick={() => handleFilter(3)}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15,
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="relative bg-linear-to-br from-emerald-500 to-green-400 rounded-2xl px-5 py-4 cursor-pointer shadow-lg shadow-green-200/60 dark:shadow-green-900/40 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-white/10" />
                <div className="absolute -right-1 bottom-2 w-12 h-12 rounded-full bg-white/10" />
                <div className="flex items-start justify-between relative">
                  <div>
                    <p className="text-emerald-100 text-xs font-semibold mb-1 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5" /> All Orders
                    </p>
                    <span className="text-4xl font-extrabold text-white mt-1 block">
                      {allOrdersTotal}
                    </span>
                    <p className="text-white/60 text-[10px] mt-2">
                      Total lifetime orders
                    </p>
                  </div>
                  <div className="bg-white/20 rounded-xl p-2.5 mt-1">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Completion summary pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22 }}
            className="flex items-center gap-3 mb-5 flex-wrap"
          >
            <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 px-3 py-1.5 rounded-full">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              <span className="text-xs font-bold text-green-700 dark:text-green-400">
                {todayCompleted} Completed
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 px-3 py-1.5 rounded-full">
              <AlertCircle className="w-3.5 h-3.5 text-red-400" />
              <span className="text-xs font-bold text-red-600 dark:text-red-400">
                {todayUncompleted} Pending
              </span>
            </div>
            {todayTotal > 0 && (
              <div className="flex items-center gap-1.5 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 px-3 py-1.5 rounded-full">
                <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400">
                  {Math.round((todayCompleted / todayTotal) * 100)}% completion
                  rate
                </span>
              </div>
            )}
          </motion.div>

          {/* Today section header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-3 mb-4"
          >
            <h2 className="text-lg font-extrabold text-gray-900 dark:text-gray-100">
              {selectedDateType === 1
                ? "Today"
                : selectedDateType === 2
                ? "Tomorrow"
                : "All Days"}
            </h2>
            <div className="flex-1 h-px bg-linear-to-r from-orange-200 dark:from-orange-800 to-transparent" />
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
              {new Date().toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
                weekday: "long",
              })}
            </span>
          </motion.div>

          {/* Category grids */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {categories
              .filter((cat) => cat.items.length > 0)
              .map((cat, i) => (
                <CategoryTable key={cat.name} cat={cat} index={i} />
              ))}
            {categories.every((cat) => cat.items.length === 0) && (
              <div className="col-span-2 text-center py-16 text-gray-400 dark:text-gray-600 text-sm font-medium">
                No orders found for today.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
