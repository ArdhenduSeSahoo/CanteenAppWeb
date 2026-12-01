import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  ClipboardList,
  ArrowLeft,
  CheckCircle,
  Clock,
  XCircle,
  CalendarDays,
  Coffee,
  Utensils,
  Cookie,
  Moon,
  Trash2,
  Star,
  ThumbsUp,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useAppDispatchEmployeeDetails,
  useAppSelectorEmployeeDetails,
} from "../store/hooks/EmployeeDataHooks";
import { selectAllOrders_employee } from "../store/selectors/EmployeeItemDataSelector";
import {
  getAllOrders,
  cancelOrder,
} from "../store/slices/employeeSlice/OrdersSlice";
import type { OrderFoodItem } from "../models/OrdersModel";
import { PageRoutesURL } from "../constants/page-routes";
import { Api_Get_Call } from "../store/ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../constants/api";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";

const MONTH_NAMES = [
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
const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDateStr(dateStr: string) {
  const d = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  if (today.getTime() === target.getTime()) return "Today";
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (tomorrow.getTime() === target.getTime()) return "Tomorrow";
  return `${DAY_SHORT[d.getDay()]}, ${d.getDate()} ${
    MONTH_NAMES[d.getMonth()]
  }`;
}

type MealCategory = "breakfast" | "lunch" | "snacks" | "dinner";

const CATEGORY_META_NEW: Record<
  MealCategory,
  {
    label: string;
    emoji: string;
    Icon: React.ElementType;
    headerBg: string;
    text: string;
    border: string;
    pill: string;
  }
> = {
  breakfast: {
    label: "Breakfast",
    emoji: "🌅",
    Icon: Coffee,
    headerBg:
      "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-800",
    pill: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  },
  lunch: {
    label: "Lunch",
    emoji: "☀️",
    Icon: Utensils,
    headerBg:
      "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
    text: "text-orange-700 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
    pill: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  },
  snacks: {
    label: "Snacks",
    emoji: "🍟",
    Icon: Cookie,
    headerBg:
      "bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
    text: "text-yellow-700 dark:text-yellow-400",
    border: "border-yellow-200 dark:border-yellow-800",
    pill: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  },
  dinner: {
    label: "Dinner",
    emoji: "🌙",
    Icon: Moon,
    headerBg:
      "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
    text: "text-indigo-700 dark:text-indigo-400",
    border: "border-indigo-200 dark:border-indigo-800",
    pill: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400",
  },
};

const MEAL_CATEGORY_ORDER: MealCategory[] = [
  "breakfast",
  "lunch",
  "snacks",
  "dinner",
];

function StatusBadge({ item }: { item: OrderFoodItem }) {
  if (item.isCanceled) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white bg-red-400">
        <XCircle className="w-3 h-3" />
        Canceled
      </span>
    );
  }
  if (item.isCompleted) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white bg-green-400">
        <CheckCircle className="w-3 h-3" />
        Completed
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white bg-amber-400">
      <Clock className="w-3 h-3" />
      Pending
    </span>
  );
}

/* ── Star rating widget ──────────────────────────────────────── */
function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          className="transition-transform hover:scale-125 focus:outline-none"
        >
          <Star
            className={`w-6 h-6 transition-colors ${
              n <= (hovered || value)
                ? "fill-amber-400 stroke-amber-400"
                : "fill-gray-100 stroke-gray-300 dark:fill-gray-700 dark:stroke-gray-600"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

const RATING_LABELS: Record<number, string> = {
  1: "Poor 😞",
  2: "Fair 😐",
  3: "Good 🙂",
  4: "Great 😊",
  5: "Excellent 🤩",
};

/* ── Inline rating panel per item ────────────────────────────── */
function RatingPanel({
  orderId,
  userId,
  rating,
  userreview,
}: {
  orderId: string;
  userId: number;
  rating: number | null;
  userreview: string;
}) {
  let existing = { rating, review: userreview };
  //console.log(existing);
  let hasrating = false;
  if (existing.rating && existing.rating > 0) {
    hasrating = true;
  } else {
    hasrating = false;
  }
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(existing?.rating ?? 0);
  const [review, setReview] = useState(existing?.review ?? "");
  const [submitted, setSubmitted] = useState(hasrating);

  async function submit() {
    if (stars <= 0) return;
    //
    try {
      await Api_Get_Call(ApiEndpoints.AddReview, {
        orderId: orderId,
        userId: userId,
        rating: stars,
        review: review.trim(),
      });
    } catch {
      // silently continue — optimistic update
    } finally {
      //setSaving(false);
      //setSubmitted(true);
      //setEditing(false);
      setSubmitted(true);
      setOpen(false);
      existing.rating = stars;
      existing.review = review.trim();
    }
    //rateItem(orderId, itemId, stars, review.trim());
  }

  /* Already rated — show compact badge */
  if (submitted) {
    const r = { rating: stars, review };
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className=" flex items-start gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl px-3 py-2"
      >
        <ThumbsUp className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`w-3 h-3 ${
                    n <= r.rating
                      ? "fill-amber-400 stroke-amber-400"
                      : "fill-gray-200 stroke-gray-300 dark:fill-gray-700 dark:stroke-gray-600"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400">
              {RATING_LABELS[r.rating]}
            </span>
          </div>
          {r.review && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 italic line-clamp-2">
              "{r.review}"
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="">
      {/* Trigger button */}
      {!open && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 border border-orange-100 dark:border-orange-800 px-3 py-1.5 rounded-full transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Rate &amp; Review
        </motion.button>
      )}

      {/* Expanded form */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex overflow-hidden w-full"
          >
            <div className="flex flex-col bg-orange-50/60 gap-1 dark:bg-gray-700/40 border border-orange-100 dark:border-gray-600 rounded-2xl p-3">
              <div className="flex flex-row">
                {/* Stars */}
                <div className="">
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1.5">
                    Your rating
                  </p>
                  <div className="flex items-center gap-3">
                    <StarPicker value={stars} onChange={setStars} />
                    {stars > 0 && (
                      <motion.span
                        key={stars}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-xs font-bold text-amber-600 dark:text-amber-400"
                      >
                        {RATING_LABELS[stars]}
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Review */}
                <div>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 mb-1.5">
                    Write a review{" "}
                    <span className="font-normal">(optional)</span>
                  </p>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    rows={2}
                    maxLength={200}
                    placeholder="How was the food? Any suggestions?"
                    className="w-full text-sm px-3 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-400 transition resize-none"
                  />
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 text-right mt-0.5">
                    {review.length}/200
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                {/* Actions */}
                <div className="flex items-center gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={submit}
                    disabled={!stars}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm p-2 rounded-xl transition-colors"
                  >
                    Submit Review
                  </motion.button>
                  <button
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 text-sm  text-gray-500 rounded-xl  hover:bg-orange-100 dark:hover:bg-gray-900 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type RatingFilter = "All" | "Todays";
const FILTERS: RatingFilter[] = ["All", "Todays"];

/* ── Page ────────────────────────────────────────────────────── */

export default function OrdersPage() {
  const dispatch = useAppDispatchEmployeeDetails();
  const ordersState = useAppSelectorEmployeeDetails(selectAllOrders_employee);
  const [confirmItem, setConfirmItem] = useState<OrderFoodItem | null>(null);
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  const userid = profile?.id || 0;
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>("All");
  useEffect(() => {
    if (ratingFilter === "Todays") {
      dispatch(getAllOrders({ userID: userid, showAllOrder: false }));
    } else {
      dispatch(getAllOrders({ userID: userid, showAllOrder: true }));
    }
  }, [dispatch, ratingFilter, userid]);

  const data = ordersState.data;

  const groupedOrders: Record<MealCategory, OrderFoodItem[]> = {
    breakfast: data?.breakFastFoodOrders ?? [],
    lunch: data?.lunchFoodOrders ?? [],
    snacks: data?.snacksFoodOrders ?? [],
    dinner: data?.dinnerFoodOrders ?? [],
  };

  const totalItems = MEAL_CATEGORY_ORDER.reduce(
    (sum, cat) => sum + groupedOrders[cat].length,
    0
  );

  // Loading skeleton
  if (ordersState.isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-pulse"
          >
            <div className="h-12 bg-gray-100 dark:bg-gray-700" />
            <div className="bg-white dark:bg-gray-800 p-4 space-y-3">
              {[1, 2].map((j) => (
                <div key={j} className="flex gap-3">
                  <div className="w-14 h-14 rounded-xl bg-gray-100 dark:bg-gray-700 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Error state
  if (ordersState.error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <XCircle className="w-10 h-10 text-red-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Failed to load orders
        </h2>
        <p className="text-gray-400 text-sm mt-2">{ordersState.error}</p>
        <button
          onClick={() =>
            dispatch(
              getAllOrders({ userID: profile?.id || 0, showAllOrder: true })
            )
          }
          className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  // Empty state
  // if (!data || totalItems === 0) {
  //   return <></>;
  // }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Confirmation Dialog */}
      <AnimatePresence>
        {confirmItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full mx-auto mb-4">
                <Trash2 className="w-5 h-5 text-red-500" />
              </div>
              <h2 className="text-base font-bold text-gray-900 dark:text-gray-100 text-center">
                Cancel Order?
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-1">
                Are you sure you want to cancel{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200">
                  {confirmItem.foodName}
                </span>
                ?
              </p>
              <p className="text-[10px] text-gray-400 text-center mt-0.5">
                Order ID: {confirmItem.orderID}
              </p>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setConfirmItem(null)}
                  className="flex-1 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Keep
                </button>
                <button
                  disabled={ordersState.isCancelLoading}
                  onClick={() => {
                    dispatch(
                      cancelOrder({
                        userID: profile?.id || 0,
                        orderID: confirmItem.orderID,
                      })
                    );
                    setConfirmItem(null);
                  }}
                  className="flex-1 py-2 rounded-xl bg-red-500 hover:bg-red-600 disabled:opacity-60 text-sm font-semibold text-white transition-colors"
                >
                  {ordersState.isCancelLoading ? "Canceling…" : "Yes, Cancel"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-orange-50 dark:hover:bg-gray-700 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Your Orders
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {totalItems} item{totalItems !== 1 ? "s" : ""} ordered
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-wrap ">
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
          <div className="flex items-center gap-1.5 flex-wrap">
            {FILTERS.map((opt) => (
              <button
                key={opt}
                onClick={() => setRatingFilter(opt)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  ratingFilter === opt
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
      {(!data || totalItems === 0) && (
        <>
          <div className="max-w-5xl mx-auto px-4 py-16 text-center">
            <div className="w-20 h-20 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ClipboardList className="w-10 h-10 text-orange-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              No orders yet
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              Place an order to see it here
            </p>
            <Link href={PageRoutesURL.DASHBOARD}>
              <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors">
                Browse Menu
              </button>
            </Link>
          </div>
        </>
      )}
      {(data || totalItems >= 0) && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MEAL_CATEGORY_ORDER.filter(
              (cat) => groupedOrders[cat].length > 0
            ).map((cat, ci) => {
              const meta = CATEGORY_META_NEW[cat];
              const items = groupedOrders[cat];
              const subtotal = items.reduce(
                (s, i) => s + i.totalEmployeePrice * i.quantity,
                0
              );

              return (
                <motion.div
                  key={cat}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: ci * 0.08,
                    duration: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`rounded-2xl border ${meta.border} overflow-hidden shadow-sm`}
                >
                  {/* Category header */}
                  <div
                    className={`${meta.headerBg} border-b ${meta.border} px-4 py-3 flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{meta.emoji}</span>
                      <div>
                        <p className={`font-extrabold text-sm ${meta.text}`}>
                          {meta.label}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">
                          {items.length} item{items.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <span className={`text-sm font-extrabold ${meta.text}`}>
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="bg-white dark:bg-gray-800 divide-y divide-gray-50  dark:divide-gray-700">
                    {items.map((item, idx) => (
                      <div className="rounded-2xl border border-orange-200 mt-0.5">
                        <motion.div
                          key={item.orderID}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: ci * 0.08 + idx * 0.05,
                            duration: 0.28,
                          }}
                          className="flex items-center px-4 py-3"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                              {item.foodName}
                            </p>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                              Order ID: {item.orderID}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5">
                              <CalendarDays className="w-3 h-3 text-orange-400 shrink-0" />
                              <span className="text-xs font-semibold text-orange-500">
                                {formatDateStr(item.orderDateCustom)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                              <span
                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.pill}`}
                              >
                                ×{item.quantity}
                              </span>
                              <StatusBadge item={item} />
                            </div>
                          </div>
                          <div className="text-right shrink-0 flex flex-col items-end gap-1 ">
                            <p className="text-sm font-extrabold text-gray-800 dark:text-gray-200">
                              ₹
                              {(
                                item.totalEmployeePrice * item.quantity
                              ).toFixed(2)}
                            </p>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">
                              ₹{item.totalEmployeePrice} each
                            </p>
                            {!item.isCompleted && !item.isCanceled && (
                              <button
                                onClick={() => setConfirmItem(item)}
                                className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors"
                                title="Cancel order"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                        {item.isCompleted && (
                          <motion.div
                            key={item.orderID + "-" + idx}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: ci * 0.08 + idx * 0.05,
                              duration: 0.28,
                            }}
                            className="flex w-full  px-4"
                          >
                            <RatingPanel
                              orderId={item.orderID}
                              rating={item.rating}
                              userId={userid}
                              userreview={item.review}
                            />
                          </motion.div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
