import React from "react";
import { Link } from "wouter";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Coffee,
  Utensils,
  Cookie,
  Moon,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { useAppSelectorEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import { selectCartItemList_employee } from "../store/selectors/EmployeeItemDataSelector";
import { useAppDispatchEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import {
  decreaseCartItem,
  deleteCartItem,
  getCartItemList,
  increaseCartItem,
  placeOrder,
  resetPlaceOrderStatus,
} from "../store/slices/employeeSlice/CartDetailSlice";
import type { CartFoodOrdersItem } from "../models/CartDetailsModel";
import type { CartItemInOrdersItem } from "../models/CartDetailsModel";
import type { OutOfStockOrdersItem } from "../models/CartDetailsModel";
import { Image_Base_URL } from "../constants/api";
import { PageRoutesURL } from "../constants/page-routes";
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
const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

type CartCategory = "breakfast" | "lunch" | "snacks" | "dinner";

function formatDate(d: Date) {
  return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${
    MONTH_NAMES[d.getMonth()]
  }`;
}

const CATEGORY_META: Record<
  CartCategory,
  {
    label: string;
    Icon: React.ElementType;
    headerBg: string;
    text: string;
    border: string;
    subtleBg: string;
  }
> = {
  breakfast: {
    label: "Breakfast",
    Icon: Coffee,
    headerBg:
      "bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20",
    text: "text-amber-700 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-800",
    subtleBg: "bg-amber-50 dark:bg-amber-900/20",
  },
  lunch: {
    label: "Lunch",
    Icon: Utensils,
    headerBg:
      "bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20",
    text: "text-orange-700 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
    subtleBg: "bg-orange-50 dark:bg-orange-900/20",
  },
  snacks: {
    label: "Snacks",
    Icon: Cookie,
    headerBg:
      "bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20",
    text: "text-yellow-700 dark:text-yellow-400",
    border: "border-yellow-200 dark:border-yellow-800",
    subtleBg: "bg-yellow-50 dark:bg-yellow-900/20",
  },
  dinner: {
    label: "Dinner",
    Icon: Moon,
    headerBg:
      "bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20",
    text: "text-indigo-700 dark:text-indigo-400",
    border: "border-indigo-200 dark:border-indigo-800",
    subtleBg: "bg-indigo-50 dark:bg-indigo-900/20",
  },
};

const CATEGORY_ORDER: CartCategory[] = [
  "breakfast",
  "lunch",
  "snacks",
  "dinner",
];

const OUT_OF_DATE_META = {
  label: "Out of Date",
  Icon: AlertTriangle,
  headerBg:
    "bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20",
  text: "text-red-700 dark:text-red-400",
  border: "border-red-200 dark:border-red-800",
  subtleBg: "bg-red-50 dark:bg-red-900/20",
};

const MAX_CART_ITEM_META = {
  label: "Max Cart Item In Orders",
  Icon: AlertTriangle,
  headerBg:
    "bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-sky-900/20 dark:to-cyan-900/20",
  text: "text-sky-700 dark:text-sky-400",
  border: "border-sky-200 dark:border-sky-800",
  subtleBg: "bg-sky-50 dark:bg-sky-900/20",
};

function Rupee() {
  return <>{"\u20B9"}</>;
}

export default function CartPage() {
  const selectedDate = new Date();

  const cartItemList = useAppSelectorEmployeeDetails(
    selectCartItemList_employee
  );
  const dispatch = useAppDispatchEmployeeDetails();
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  const isPlaceOrderLoading = cartItemList.isPlaceOrderLoading;
  const isPlaceOrderSuccess = cartItemList.isPlaceOrderSuccess;
  const placeOrderError = cartItemList.placeOrderError;

  useEffect(() => {
    (async () => {
      const userID = profile?.id || 0; // Replace with actual user ID
      await dispatch(getCartItemList({ userID }));
    })();
    return () => {
      dispatch(resetPlaceOrderStatus());
    };
  }, [dispatch]);

  const handleOrder = () => {
    dispatch(placeOrder({ userID: profile?.id || 0 }));
  };

  const handleDeleteItem = (itemID: number) => {
    dispatch(
      deleteCartItem({
        userID: profile?.id || 0,
        itemID,
      })
    );
  };

  const handleIncreaseItem = (itemID: number) => {
    dispatch(
      increaseCartItem({
        userID: profile?.id || 0,
        itemID,
      })
    );
  };

  const handleDecreaseItem = (itemID: number) => {
    dispatch(
      decreaseCartItem({
        userID: profile?.id || 0,
        itemID,
      })
    );
  };

  const reduxCartData = cartItemList.data;
  const isLoading = cartItemList.isLoading;

  if (isLoading && !reduxCartData) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="animate-spin">
            <ShoppingBag className="w-10 h-10 text-orange-300" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Loading cart...
        </h2>
      </div>
    );
  }

  if (
    (!reduxCartData && !isPlaceOrderSuccess) ||
    (reduxCartData &&
      reduxCartData.breakFastFoodOrders.length === 0 &&
      reduxCartData.lunchFoodOrders.length === 0 &&
      reduxCartData.snacksFoodOrders.length === 0 &&
      reduxCartData.dinnerFoodOrders.length === 0 &&
      reduxCartData.outOfStockOrders.length === 0 &&
      reduxCartData.maxCartItemInOrders.length === 0 &&
      !isPlaceOrderSuccess)
  ) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-orange-50 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-10 h-10 text-orange-300" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Your cart is empty
        </h2>
        <p className="text-gray-400 text-sm mt-2">
          Add some delicious items from the menu
        </p>
        <Link href={PageRoutesURL.DASHBOARD}>
          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors">
            Browse Menu
          </button>
        </Link>
      </div>
    );
  }

  const isToday = (() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const s = new Date(selectedDate);
    s.setHours(0, 0, 0, 0);
    return t.getTime() === s.getTime();
  })();

  const grouped: Partial<Record<CartCategory, CartFoodOrdersItem[]>> = {
    breakfast: reduxCartData?.breakFastFoodOrders || [],
    lunch: reduxCartData?.lunchFoodOrders || [],
    snacks: reduxCartData?.snacksFoodOrders || [],
    dinner: reduxCartData?.dinnerFoodOrders || [],
  };

  const presentCategories = CATEGORY_ORDER.filter(
    (cat) => grouped[cat] && grouped[cat]!.length > 0
  );
  const outOfDateItems: OutOfStockOrdersItem[] =
    reduxCartData?.outOfStockOrders || [];
  const maxCartItemInOrders: CartItemInOrdersItem[] =
    reduxCartData?.maxCartItemInOrders || [];

  const cartCount = Object.values(grouped).reduce(
    (total, items) => total + (items ? items.length : 0),
    outOfDateItems.length
  );
  const cartTotal = Object.values(grouped).reduce((total, items) => {
    if (!items) return total;
    return total + items.reduce((sum, item) => sum + item.totalPrice, 0);
  }, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <AnimatePresence>
        {isPlaceOrderSuccess && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-success-title"
              className="relative w-full max-w-sm rounded-2xl bg-white dark:bg-gray-800 border border-green-100 dark:border-green-900/40 shadow-xl px-5 py-6 text-center"
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                onClick={() => dispatch(resetPlaceOrderStatus())}
                className="absolute right-3 top-3 rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 transition-colors"
                aria-label="Close order success popup"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9 text-green-500" />
              </div>
              <h2
                id="order-success-title"
                className="text-xl font-bold text-gray-900 dark:text-gray-100"
              >
                Order Placed!
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                Your cart has been refreshed.
              </p>
              <Link href={PageRoutesURL.ORDERS}>
                <button className="mt-5 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full transition-colors">
                  Go to Orders
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-orange-50 dark:hover:bg-gray-700 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Your Cart
        </h1>
        <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-semibold px-2 py-0.5 rounded-full">
          {cartCount} {cartCount === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-2xl px-4 py-3 mb-5 hidden">
        <CalendarDays className="w-4 h-4 text-orange-500 shrink-0" />
        <div>
          <p className="text-xs text-orange-400 font-medium">Booking for</p>
          <p className="text-sm font-bold text-orange-600 dark:text-orange-400">
            {formatDate(selectedDate)}
            {isToday && (
              <span className="ml-1.5 text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded-full font-semibold">
                Today
              </span>
            )}
          </p>
        </div>
        <Link
          href="/"
          className="ml-auto text-xs text-orange-400 hover:text-orange-600 font-medium underline underline-offset-2"
        >
          Change
        </Link>
      </div>
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: CATEGORY_ORDER.length * 0.07,
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="bg-white dark:bg-gray-800 rounded-2xl border border-orange-100 dark:border-gray-700 shadow-sm p-4 space-y-3 md:col-span-2"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-bold text-gray-900 dark:text-gray-100 text-sm">
            Order Summary
          </h2>
          <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-semibold px-2 py-0.5 rounded-full">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {presentCategories.map((cat) => {
            const meta = CATEGORY_META[cat];
            const items = grouped[cat]!;
            const subtotal = items.reduce((s, i) => s + i.totalPrice, 0);
            const Icon = meta.Icon;

            return (
              <div
                key={cat}
                className={`rounded-xl border ${meta.border} ${meta.subtleBg} p-3`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon className={`w-4 h-4 ${meta.text} shrink-0`} />
                    <p
                      className={`text-[10px] font-bold uppercase tracking-wide ${meta.text} truncate`}
                    >
                      {meta.label}
                    </p>
                  </div>
                  <span className={`text-xs font-bold ${meta.text} shrink-0`}>
                    <Rupee />
                    {subtotal}
                  </span>
                </div>
                <div className="space-y-1">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <span className="truncate">
                        {item.foodName} x {item.quantity}
                      </span>
                      <span className="font-medium shrink-0">
                        <Rupee />
                        {item.totalPrice}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-dashed border-gray-100 dark:border-gray-700 pt-3 flex items-center justify-between">
          <span className="font-bold text-gray-900 dark:text-gray-100">
            Total
          </span>
          <span className="font-extrabold text-orange-500 text-lg">
            <Rupee />
            {cartTotal}
          </span>
        </div>

        <button
          onClick={handleOrder}
          disabled={isPlaceOrderLoading || cartTotal <= 0}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed active:scale-[0.98] text-white font-bold py-3 rounded-2xl transition-all text-sm"
        >
          {isPlaceOrderLoading ? (
            "Placing Order..."
          ) : (
            <>
              Place Order - <Rupee />
              {cartTotal}
            </>
          )}
        </button>
        {placeOrderError && (
          <p className="text-xs font-medium text-red-500 text-center">
            {placeOrderError}
          </p>
        )}
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 items-start">
        {presentCategories.map((cat, ci) => {
          const meta = CATEGORY_META[cat];
          const items = grouped[cat] || [];
          const subtotal = items.reduce((s, i) => s + i.totalPrice, 0);
          const Icon = meta.Icon;

          return (
            <motion.section
              key={cat}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: ci * 0.07,
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`rounded-2xl border ${meta.border} overflow-hidden shadow-sm bg-white dark:bg-gray-800`}
            >
              <div
                className={`${meta.headerBg} border-b ${meta.border} px-4 py-3 flex items-center justify-between gap-3`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`h-8 w-8 rounded-xl ${meta.subtleBg} ${meta.text} border ${meta.border} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <h2
                      className={`text-xs font-extrabold uppercase tracking-wide ${meta.text}`}
                    >
                      {meta.label}
                    </h2>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      {items.length} {items.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
                <span className={`text-xs font-bold ${meta.text} shrink-0`}>
                  <Rupee />
                  {subtotal}
                </span>
              </div>

              <div className="divide-y divide-gray-50 dark:divide-gray-700">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center gap-3 px-4 py-3"
                    >
                      <img
                        src={Image_Base_URL + item.foodImageURL}
                        alt={item.foodName}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-gray-100 dark:border-gray-700"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                          {item.foodName}
                        </p>
                        <p className="text-orange-500 font-semibold text-xs mt-0.5">
                          <Rupee />
                          {item.employeePrice} each
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <CalendarDays className="w-3 h-3 text-gray-400 shrink-0" />
                          <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">
                            {formatDate(new Date(item.orderDate))}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex items-center bg-orange-500 rounded-full overflow-hidden">
                          <button
                            onClick={() => handleDecreaseItem(item.id)}
                            className="text-white hover:bg-orange-600 px-2 py-1.5 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-white text-xs font-bold min-w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleIncreaseItem(item.id)}
                            className="text-white hover:bg-orange-600 px-2 py-1.5 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-extrabold text-gray-700 dark:text-gray-300 min-w-10 text-right">
                          <Rupee />
                          {item.totalPrice}
                        </span>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-300 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.section>
          );
        })}

        {outOfDateItems.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: presentCategories.length * 0.07,
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`rounded-2xl border ${OUT_OF_DATE_META.border} overflow-hidden shadow-sm bg-white dark:bg-gray-800`}
          >
            <div
              className={`${OUT_OF_DATE_META.headerBg} border-b ${OUT_OF_DATE_META.border} px-4 py-3 flex items-center justify-between gap-3`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-8 w-8 rounded-xl ${OUT_OF_DATE_META.subtleBg} ${OUT_OF_DATE_META.text} border ${OUT_OF_DATE_META.border} flex items-center justify-center shrink-0`}
                >
                  <OUT_OF_DATE_META.Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2
                    className={`text-xs font-extrabold uppercase tracking-wide ${OUT_OF_DATE_META.text}`}
                  >
                    {OUT_OF_DATE_META.label}
                  </h2>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    {outOfDateItems.length}{" "}
                    {outOfDateItems.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <span
                className={`text-xs font-bold ${OUT_OF_DATE_META.text} shrink-0`}
              >
                Remove only
              </span>
            </div>

            <div className="divide-y divide-gray-50 dark:divide-gray-700">
              <AnimatePresence>
                {outOfDateItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-3 px-4 py-3"
                  >
                    <img
                      src={Image_Base_URL + item.foodImageURL}
                      alt={item.foodName}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-gray-100 dark:border-gray-700"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 dark:text-gray-100 truncate">
                        {item.foodName}
                      </p>
                      <p className="text-orange-500 font-semibold text-xs mt-0.5">
                        <Rupee />
                        {item.employeePrice} each
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <CalendarDays className="w-3 h-3 text-gray-400 shrink-0" />
                        <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium truncate">
                          {item.orderDate}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full">
                        x{item.quantity}
                      </span>
                      <span className="text-sm font-extrabold text-gray-700 dark:text-gray-300 min-w-10 text-right">
                        <Rupee />
                        {item.totalPrice}
                      </span>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-300 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.section>
        )}

        {maxCartItemInOrders.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: (presentCategories.length + 1) * 0.07,
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`rounded-2xl border ${MAX_CART_ITEM_META.border} overflow-hidden shadow-sm bg-white dark:bg-gray-800`}
          >
            <div
              className={`${MAX_CART_ITEM_META.headerBg} border-b ${MAX_CART_ITEM_META.border} px-4 py-3 flex items-center justify-between gap-3`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`h-8 w-8 rounded-xl ${MAX_CART_ITEM_META.subtleBg} ${MAX_CART_ITEM_META.text} border ${MAX_CART_ITEM_META.border} flex items-center justify-center shrink-0`}
                >
                  <MAX_CART_ITEM_META.Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2
                    className={`text-xs font-extrabold uppercase tracking-wide ${MAX_CART_ITEM_META.text}`}
                  >
                    {MAX_CART_ITEM_META.label}
                  </h2>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    {maxCartItemInOrders.length}{" "}
                    {maxCartItemInOrders.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <span
                className={`text-xs font-bold ${MAX_CART_ITEM_META.text} shrink-0`}
              >
                Limit reached
              </span>
            </div>

            <div className="divide-y divide-gray-50 dark:divide-gray-700">
              {maxCartItemInOrders.map((item) => (
                <div key={item.orderId} className="px-4 py-3">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Item {item.itemName} for Date {item.orderDate} can't be
                    order more than 2 times.
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}
