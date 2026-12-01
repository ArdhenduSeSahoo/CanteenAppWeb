import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ChefHat, Eye, Loader2, Search, X } from "lucide-react";
import {
  useAppDispatchCanteenDetails,
  useAppSelectorCanteenDetails,
} from "../../store/hooks/CanteenDataHooks";
import {
  getTodaysOrders,
  refreshTodaysFoodOrderCache,
  markOrderCompleted,
} from "../../store/slices/VendorSlice/VendorTodaysOrderSlice";
import type { FoodTypeFilter } from "../../store/slices/VendorSlice/VendorTodaysOrderSlice";
import { selectVendorTodaysOrder } from "../../store/selectors/CanteenItemDataSelector";
import type { TodaysFoodOrdersItemModel } from "../../models/VenderModel/TodaysOrderModel";
import { Api_Get_Call } from "../../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../constants/api";

const FOOD_TYPE_TABS: {
  label: string;
  value: FoodTypeFilter;
  emoji: string;
}[] = [
  { label: "Breakfast", value: 1, emoji: "🌅" },
  { label: "Lunch", value: 2, emoji: "🍱" },
  { label: "Snacks", value: 3, emoji: "🥪" },
  { label: "Dinner", value: 5, emoji: "🌙" },
];

const catColors: Record<
  number,
  { header: string; border: string; badge: string }
> = {
  1: {
    header:
      "from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
    border: "border-amber-200 dark:border-amber-800",
    badge:
      "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  },
  2: {
    header:
      "from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
    border: "border-orange-200 dark:border-orange-800",
    badge:
      "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  },
  3: {
    header:
      "from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
    border: "border-yellow-200 dark:border-yellow-800",
    badge:
      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  },
  5: {
    header:
      "from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
    border: "border-indigo-200 dark:border-indigo-800",
    badge:
      "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400",
  },
};

/* ── Skeleton ─────────────────────────────────────────────────── */
function RowSkeleton() {
  return (
    <>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <tr key={i} className="animate-pulse">
          <td className="px-4 py-3">
            <div className="h-3 w-16 rounded bg-gray-200 dark:bg-gray-700" />
          </td>
          <td className="px-3 py-3">
            <div className="h-3 w-24 rounded bg-gray-200 dark:bg-gray-700" />
          </td>
          <td className="px-3 py-3">
            <div className="h-3 w-14 rounded bg-gray-200 dark:bg-gray-700" />
          </td>
          <td className="px-3 py-3">
            <div className="h-3 w-28 rounded bg-gray-200 dark:bg-gray-700" />
          </td>
          <td className="px-3 py-3">
            <div className="h-3 w-20 rounded bg-gray-200 dark:bg-gray-700" />
          </td>
          <td className="px-3 py-3 text-center">
            <div className="h-3 w-6 rounded bg-gray-200 dark:bg-gray-700 mx-auto" />
          </td>
          <td className="px-3 py-3 text-center">
            <div className="h-5 w-14 rounded-full bg-gray-200 dark:bg-gray-700 mx-auto" />
          </td>
          <td className="px-3 py-3 text-center">
            <div className="h-6 w-16 rounded-lg bg-gray-200 dark:bg-gray-700 mx-auto" />
          </td>
        </tr>
      ))}
    </>
  );
}

/* ── Detail Modal ─────────────────────────────────────────────── */
function DetailModal({
  item,
  onClose,
}: {
  item: TodaysFoodOrdersItemModel;
  onClose: () => void;
}) {
  const foodTab = FOOD_TYPE_TABS.find((t) => t.value === item.foodType);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100 dark:border-gray-700"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <div>
              <h2 className="text-base font-extrabold text-gray-900 dark:text-gray-100">
                Order Details
              </h2>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 font-mono">
                {item.foodOrderId}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5 space-y-3">
            {[
              { label: "Employee", value: item.employeeName },
              { label: "Emp. Code", value: item.employeeCode },
              {
                label: "Food",
                value: `${item.foodName}${
                  foodTab ? ` (${foodTab.emoji} ${foodTab.label})` : ""
                }`,
              },
              { label: "Quantity", value: String(item.quantity) },
              {
                label: "Order Date",
                value: item.orderDate
                  ? new Date(item.orderDate).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })
                  : "—",
              },
              {
                label: "Status",
                value: item.isCompleted ? "Completed" : "Pending",
                highlight: item.isCompleted
                  ? "text-green-600 dark:text-green-400"
                  : "text-amber-600 dark:text-amber-400",
              },
            ].map(({ label, value, highlight }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 py-2 border-b border-gray-50 dark:border-gray-800 last:border-0"
              >
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide shrink-0">
                  {label}
                </span>
                <span
                  className={`text-sm font-semibold text-right ${
                    highlight ?? "text-gray-800 dark:text-gray-100"
                  }`}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm font-bold text-gray-700 dark:text-gray-200 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── Order Table ──────────────────────────────────────────────── */
function OrderTable({
  items,
  foodType,
  isLoading,
  loadingRows,
  onComplete,
  onView,
}: {
  items: TodaysFoodOrdersItemModel[];
  foodType: FoodTypeFilter;
  isLoading: boolean;
  loadingRows: Set<string>;
  onComplete: (foodOrderId: string) => void;
  onView: (item: TodaysFoodOrdersItemModel) => void;
}) {
  const c = catColors[foodType] ?? catColors[1];
  const tab = FOOD_TYPE_TABS.find((t) => t.value === foodType);

  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-2xl border ${c.border} shadow-sm overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`bg-linear-to-r ${c.header} border-b ${c.border} px-4 py-3 flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <span className="text-base">{tab?.emoji}</span>
          <span className="font-extrabold text-sm text-gray-800 dark:text-gray-100">
            {tab?.label}
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.badge}`}
          >
            {items.length} orders
          </span>
        </div>
        <div className="text-xs font-semibold text-gray-400 dark:text-gray-500">
          {items.reduce((s, i) => s + i.quantity, 0)} total qty
        </div>
      </div>

      {isLoading ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-50 dark:border-gray-700">
                <th className="text-left px-4 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Date
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Order ID
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Emp. Code
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Employee
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Food
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Qty
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Status
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
              <RowSkeleton />
            </tbody>
          </table>
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-600 text-sm font-medium">
          No orders found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-50 dark:border-gray-700">
                <th className="text-left px-4 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Date
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Order ID
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Emp. Code
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Employee
                </th>
                <th className="text-left px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Food
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Qty
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Status
                </th>
                <th className="text-center px-3 py-2.5 text-[11px] font-bold text-gray-400 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700/60">
              {items.map((item, i) => (
                <tr
                  key={i}
                  className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors"
                >
                  <td className="px-4 py-3 text-[11px] text-gray-500 whitespace-nowrap font-medium">
                    {item.orderDate
                      ? new Date(item.orderDate).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-3 py-3 text-xs font-mono text-gray-600 dark:text-gray-300">
                    {item.foodOrderId}
                  </td>
                  <td className="px-3 py-3 text-xs font-semibold text-gray-700 dark:text-gray-200">
                    {item.employeeCode}
                  </td>
                  <td className="px-3 py-3 text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {item.employeeName}
                  </td>
                  <td className="px-3 py-3 text-sm text-gray-700 dark:text-gray-200">
                    {item.foodName}
                  </td>
                  <td className="px-3 py-3 text-center text-sm font-bold text-gray-700 dark:text-gray-200">
                    {item.quantity}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {item.isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                        <CheckCircle className="w-2.5 h-2.5" /> Done
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                        <ChefHat className="w-2.5 h-2.5" /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-center">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onView(item)}
                        className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-blue-500 dark:text-blue-400 transition-colors"
                        title="View details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {!item.isCompleted && (
                        <button
                          onClick={() => onComplete(item.foodOrderId)}
                          disabled={loadingRows.has(item.foodOrderId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-green-500 hover:bg-green-600 disabled:bg-green-300 dark:disabled:bg-green-800 text-white transition-colors"
                        >
                          {loadingRows.has(item.foodOrderId) ? (
                            <Loader2 className="w-2.5 h-2.5 animate-spin" />
                          ) : (
                            <CheckCircle className="w-2.5 h-2.5" />
                          )}
                          {loadingRows.has(item.foodOrderId)
                            ? "Saving…"
                            : "Complete"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ── Main Page ────────────────────────────────────────────────── */
export default function VendorTodayOrders() {
  const dispatch = useAppDispatchCanteenDetails();
  const { data, isLoading, error, selectedFoodType } =
    useAppSelectorCanteenDetails(selectVendorTodaysOrder);

  const [searchInput, setSearchInput] = useState("");
  const [loadingRows, setLoadingRows] = useState<Set<string>>(new Set());
  const [modalItem, setModalItem] = useState<TodaysFoodOrdersItemModel | null>(
    null
  );
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchOrders = useCallback(
    (foodType: FoodTypeFilter, searchKey: string) => {
      dispatch(getTodaysOrders({ foodType, searchKey }));
    },
    [dispatch]
  );

  const handleComplete = useCallback(
    async (foodOrderId: string) => {
      setLoadingRows((prev) => new Set(prev).add(foodOrderId));
      try {
        await Api_Get_Call(ApiEndpoints.CompleteFoodOrder, {
          foodorderid: foodOrderId,
        });
        // Only mark the clicked row as completed — no full page reload
        dispatch(markOrderCompleted(foodOrderId));
      } finally {
        setLoadingRows((prev) => {
          const next = new Set(prev);
          next.delete(foodOrderId);
          return next;
        });
      }
    },
    [dispatch]
  );

  // Initial load — refresh cache first, then fetch orders
  useEffect(() => {
    dispatch(refreshTodaysFoodOrderCache());
    fetchOrders(selectedFoodType, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFoodTypeChange = (type: FoodTypeFilter) => {
    setSearchInput("");
    fetchOrders(type, "");
  };

  const handleSearchKeyUp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchInput(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchOrders(selectedFoodType, val);
    }, 400);
  };

  const handleSearchClick = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    fetchOrders(selectedFoodType, searchInput);
  };

  const handleRefreshClick = () => {
    dispatch(refreshTodaysFoodOrderCache());
    fetchOrders(selectedFoodType, "");
  };

  return (
    <div className="p-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-5"
      >
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">
          Today's Orders
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
          {data?.screenTitle ??
            new Date().toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
        </p>
      </motion.div>

      {/* Filter + Search row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5 flex-wrap justify-between">
        <div className="flex gap-3">
          {/* Food type tabs */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {FOOD_TYPE_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => handleFoodTypeChange(tab.value)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  selectedFoodType === tab.value
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                }`}
              >
                <span>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={searchInput}
                onChange={handleSearchKeyUp}
                placeholder="Search employee, food, order ID…"
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700/60 text-gray-900 dark:text-gray-100 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
              />
            </div>
            <button
              onClick={handleSearchClick}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors shrink-0"
            >
              Search
            </button>
          </div>
        </div>
        <div className="flex items-center mr-3">
          <button
            onClick={handleRefreshClick}
            className="px-4 py-2 rounded-xl bg-green-500 hover:bg-green-600 text-white text-xs font-bold transition-colors shrink-0 "
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Content */}
      <OrderTable
        items={data?.foodOrders ?? []}
        foodType={selectedFoodType}
        isLoading={isLoading}
        loadingRows={loadingRows}
        onComplete={handleComplete}
        onView={(item) => setModalItem(item)}
      />

      {/* Detail modal */}
      {modalItem && (
        <DetailModal item={modalItem} onClose={() => setModalItem(null)} />
      )}
    </div>
  );
}
