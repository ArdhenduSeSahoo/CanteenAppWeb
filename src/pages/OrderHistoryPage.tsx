import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  History,
  Star,
  Send,
  Pencil,
  CalendarDays,
  X,
  ChevronDown,
  ShoppingBag,
  RefreshCw,
} from "lucide-react";
import { Api_Get_Call } from "../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints, Image_Base_URL } from "../constants/api";
import type {
  OrderHistorysModel,
  AllFoodOrdersHistoryItem,
} from "../models/OrdersModel";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";

/* ── Constants ───────────────────────────────────────────────── */
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const STAR_LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent"];

const FOOD_TYPE_LABEL: Record<number, string> = {
  1: "Breakfast",
  2: "Lunch",
  3: "Snacks",
  4: "Dinner",
};
const FOOD_TYPE_COLOR: Record<number, string> = {
  1: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  2: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
  3: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  4: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
};

type RatingFilter = "All" | "Rated" | "Unrated";
interface MonthYear {
  month: number;
  year: number;
}

/* ── Skeleton ────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col animate-pulse">
      <div className="w-full h-36 bg-gray-200 dark:bg-gray-700" />
      <div className="px-3 pt-2.5 pb-1 flex-1 flex flex-col gap-2">
        <div className="h-3.5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="flex justify-between">
          <div className="h-3 w-16 bg-gray-100 dark:bg-gray-700/60 rounded-full" />
          <div className="h-3 w-10 bg-gray-100 dark:bg-gray-700/60 rounded" />
        </div>
      </div>
      <div className="mx-3 border-t border-gray-100 dark:border-gray-700 my-1" />
      <div className="px-3 pb-3 flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded-full"
          />
        ))}
      </div>
    </div>
  );
}

/* ── Month picker ────────────────────────────────────────────── */
function MonthDropdown({
  value,
  onChange,
  options,
}: {
  value: MonthYear;
  onChange: (v: MonthYear) => void;
  options: MonthYear[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const label = `${MONTH_NAMES[value.month - 1]} ${value.year}`;

  return (
    <div ref={ref} className="relative">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 pl-3.5 pr-3 py-2 rounded-xl bg-white dark:bg-gray-800 border border-orange-200 dark:border-gray-600 shadow-sm hover:border-orange-400 transition-colors cursor-pointer"
      >
        <CalendarDays className="w-4 h-4 text-orange-500 shrink-0" />
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 whitespace-nowrap">
          {label}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </motion.span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-[calc(100%+6px)] z-50 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-xl overflow-hidden min-w-45"
          >
            {Array.from(new Set(options.map((o) => o.year)))
              .sort((a, b) => b - a)
              .map((year) => (
                <div key={year}>
                  <div className="px-3 pt-2.5 pb-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {year}
                  </div>
                  {options
                    .filter((o) => o.year === year)
                    .sort((a, b) => b.month - a.month)
                    .map((opt) => {
                      const active =
                        opt.month === value.month && opt.year === value.year;
                      return (
                        <button
                          key={`${opt.year}-${opt.month}`}
                          onClick={() => {
                            onChange(opt);
                            setOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                            active
                              ? "bg-orange-500 text-white"
                              : "text-gray-700 dark:text-gray-200 hover:bg-orange-50 dark:hover:bg-gray-700"
                          }`}
                        >
                          {MONTH_NAMES[opt.month - 1]}
                        </button>
                      );
                    })}
                </div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Star row ────────────────────────────────────────────────── */
function StarRow({
  value,
  onChange,
  readonly = false,
  size = "md",
}: {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const [hover, setHover] = useState(0);
  const px = size === "lg" ? 28 : size === "md" ? 22 : 16;
  const active = hover || value;
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(s)}
          onMouseEnter={() => !readonly && setHover(s)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`transition-transform ${
            !readonly ? "hover:scale-125 cursor-pointer" : "cursor-default"
          }`}
        >
          <Star
            style={{ width: px, height: px }}
            className={`transition-colors ${
              s <= active
                ? "fill-amber-400 stroke-amber-400"
                : "fill-gray-200 stroke-gray-300 dark:fill-gray-700 dark:stroke-gray-600"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ── Item card ───────────────────────────────────────────────── */
function ItemCard({
  item,
  index,
  userId,
}: {
  item: AllFoodOrdersHistoryItem;
  index: number;
  userId: number;
}) {
  const orderDate = new Date(item.orderDate);
  const hasRating = (item.rating ?? 0) > 0;

  const [editing, setEditing] = useState(!hasRating);
  const [stars, setStars] = useState(item.rating ?? 0);
  const [text, setText] = useState(item.review ?? "");
  const [submitted, setSubmitted] = useState(hasRating);
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (!stars) return;
    setSaving(true);
    try {
      await Api_Get_Call(ApiEndpoints.AddReview, {
        orderId: item.orderID,
        userId: userId,
        rating: stars,
        review: text,
      });
    } catch {
      // silently continue — optimistic update
    } finally {
      setSaving(false);
      setSubmitted(true);
      setEditing(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.04,
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={
            item.imageName
              ? `${Image_Base_URL}${item.imageName}`
              : "/placeholder-food.jpg"
          }
          alt={item.foodName}
          className="w-full h-36 object-cover"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = "/placeholder-food.jpg";
          }}
        />
        <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
          <CalendarDays className="w-2.5 h-2.5" />
          {orderDate.getDate()} {MONTH_SHORT[orderDate.getMonth()]}
        </div>
        {submitted && (
          <div className="absolute top-2 right-2 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-white stroke-white" />
            {stars}.0
          </div>
        )}
        {item.isCanceled && (
          <div className="absolute bottom-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Cancelled
          </div>
        )}
        {item.isCompleted && !item.isCanceled && (
          <div className="absolute bottom-2 left-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Completed
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/10 to-transparent pointer-events-none" />
      </div>

      {/* Info */}
      <div className="px-3 pt-2.5 pb-1 flex-1 flex flex-col gap-1">
        <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight line-clamp-1">
          {item.foodName}
        </h3>
        <div className="flex items-center justify-between">
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              FOOD_TYPE_COLOR[item.foodType] ?? "bg-gray-100 text-gray-500"
            }`}
          >
            {FOOD_TYPE_LABEL[item.foodType] ?? "Food"}
          </span>
          <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
            ₹
            {item.totalEmployeePrice > 0
              ? item.totalEmployeePrice.toFixed(2)
              : item.totalPrice.toFixed(2)}
            {item.quantity > 1 && (
              <span className="text-[10px] font-normal text-gray-400 ml-1">
                ×{item.quantity}
              </span>
            )}
          </span>
        </div>
      </div>

      <div className="mx-3 border-t border-gray-100 dark:border-gray-700" />

      {/* Rating */}
      <div className="px-3 pt-2 pb-3 flex flex-col gap-2">
        {submitted && !editing ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between">
              <StarRow value={stars} readonly size="sm" />
              <button
                onClick={() => {
                  setEditing(true);
                  setSubmitted(false);
                }}
                className="flex items-center gap-0.5 text-[10px] text-gray-400 hover:text-orange-500 transition-colors"
              >
                <Pencil className="w-2.5 h-2.5" /> Edit
              </button>
            </div>
            {text ? (
              <p className="text-[11px] text-gray-500 dark:text-gray-400 italic leading-relaxed line-clamp-2">
                "{text}"
              </p>
            ) : (
              <p className="text-[11px] text-gray-300 dark:text-gray-600">
                {STAR_LABELS[stars]}
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <StarRow value={stars} onChange={setStars} size="md" />
              {stars > 0 && (
                <motion.span
                  key={stars}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-[11px] font-bold text-amber-500"
                >
                  {STAR_LABELS[stars]}
                </motion.span>
              )}
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a review…"
              rows={2}
              className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={handleSubmit}
                disabled={!stars || saving}
                className="flex items-center gap-1 bg-orange-500 disabled:opacity-40 hover:bg-orange-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors"
              >
                <Send className="w-2.5 h-2.5" /> {saving ? "Saving…" : "Submit"}
              </motion.button>
              {submitted && (
                <button
                  onClick={() => {
                    setEditing(false);
                    setSubmitted(true);
                  }}
                  className="text-[11px] text-gray-400 hover:text-gray-600 flex items-center gap-1"
                >
                  <X className="w-2.5 h-2.5" /> Cancel
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

/* ── Page ────────────────────────────────────────────────────── */
const FILTERS: RatingFilter[] = ["All", "Rated", "Unrated"];

export default function OrderHistoryPage() {
  const [data, setData] = useState<OrderHistorysModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  const now = new Date();
  const [selected, setSelected] = useState<MonthYear>({
    month: now.getMonth() + 1,
    year: now.getFullYear(),
  });
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>("All");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await Api_Get_Call(ApiEndpoints.GetOrderHistory, {
        userId: profile?.id || 0,
      });
      if (res?.data) {
        setData(res.data as OrderHistorysModel);
      } else {
        setError("No order history found.");
      }
    } catch {
      setError("Failed to load order history.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => fetchHistory(), 0);
    return () => clearTimeout(t);
  }, [fetchHistory, refreshKey]);

  const allOrders: AllFoodOrdersHistoryItem[] = data?.allFoodOrders ?? [];

  /* Build available month list from actual data */
  const availableMonths: MonthYear[] = [];
  const seen = new Set<string>();
  for (const item of allOrders) {
    const d = new Date(item.orderDate);
    const key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    if (!seen.has(key)) {
      seen.add(key);
      availableMonths.push({ year: d.getFullYear(), month: d.getMonth() + 1 });
    }
  }
  const currentKey = `${now.getFullYear()}-${now.getMonth() + 1}`;
  if (!seen.has(currentKey)) {
    availableMonths.push({
      year: now.getFullYear(),
      month: now.getMonth() + 1,
    });
  }

  /* Filter by selected month */
  const monthItems = allOrders.filter((item) => {
    const d = new Date(item.orderDate);
    return (
      d.getMonth() + 1 === selected.month && d.getFullYear() === selected.year
    );
  });

  const isRated = (item: AllFoodOrdersHistoryItem) => (item.rating ?? 0) > 0;

  const filtered = monthItems.filter((item) => {
    if (ratingFilter === "Rated") return isRated(item);
    if (ratingFilter === "Unrated") return !isRated(item);
    return true;
  });

  const ratedCount = monthItems.filter(isRated).length;
  const unratedCount = monthItems.length - ratedCount;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-orange-500" />
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Order History
            </h1>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            {loading
              ? "Loading…"
              : `${monthItems.length} item${
                  monthItems.length !== 1 ? "s" : ""
                } · ${ratedCount} rated`}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setRefreshKey((k) => k + 1)}
          disabled={loading}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-md transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </motion.button>
      </div>

      {/* Controls: month picker + rating filter */}
      <div className="flex items-center gap-3 mb-5 flex-wrap">
        {/* <MonthDropdown
          value={selected}
          onChange={(v) => {
            setSelected(v);
            setRatingFilter("All");
          }}
          options={availableMonths}
        /> */}
        <div className="flex items-center gap-1.5 flex-wrap hidden">
          {FILTERS.map((opt) => (
            <button
              key={opt}
              onClick={() => setRatingFilter(opt)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                ratingFilter === opt
                  ? "bg-orange-500 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-gray-600"
              }`}
            >
              {opt}
              {opt === "Unrated" && unratedCount > 0 && (
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                    ratingFilter === "Unrated"
                      ? "bg-white/30 text-white"
                      : "bg-red-400 text-white"
                  }`}
                >
                  {unratedCount}
                </span>
              )}
              {opt === "Rated" && ratedCount > 0 && (
                <span
                  className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                    ratingFilter === "Rated"
                      ? "bg-white/30 text-white"
                      : "bg-green-400 text-white"
                  }`}
                >
                  {ratedCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Skeleton */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-red-300" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {error}
          </h2>
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors text-sm"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-orange-300" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {monthItems.length === 0
              ? `No orders in ${MONTH_NAMES[selected.month - 1]} ${
                  selected.year
                }`
              : `No ${ratingFilter.toLowerCase()} items this month`}
          </h2>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && filtered.length > 0 && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected.year}-${selected.month}-${ratingFilter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          >
            {filtered.map((item, i) => (
              <ItemCard
                key={`${item.orderID}-${item.foodId}-${i}`}
                item={item}
                index={i}
                userId={profile?.id || 0}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
