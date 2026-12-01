import { Link, useLocation } from "wouter";
import { ShoppingCart, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppSelectorEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import { selectcartDetailShort_employee } from "../store/selectors/EmployeeItemDataSelector";
import { PageRoutesURL } from "../constants/page-routes";

export default function CartBar() {
  const [location] = useLocation();
  const cartDetailsShortSelector = useAppSelectorEmployeeDetails(
    selectcartDetailShort_employee
  );
  let total_count = 0;
  if (
    cartDetailsShortSelector.data &&
    cartDetailsShortSelector.isLoading == false
  ) {
    total_count = cartDetailsShortSelector.data.totalCartCount;
  }
  const visible =
    total_count > 0 &&
    location !== PageRoutesURL.CART &&
    location !== PageRoutesURL.ORDERS;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 32 }}
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm px-1"
        >
          <Link href={PageRoutesURL.CART}>
            <button className="w-full flex items-center gap-3 bg-orange-500 hover:bg-orange-600 active:scale-[0.97] text-white rounded-2xl px-4 py-3.5 shadow-xl shadow-orange-300/50 dark:shadow-orange-900/50 transition-all">
              <div className="relative shrink-0">
                <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-orange-500 text-[10px] font-extrabold rounded-full flex items-center justify-center shadow">
                  {cartDetailsShortSelector.data &&
                    cartDetailsShortSelector.data.totalCartCount}
                </span>
              </div>

              <div className="flex-1 text-left min-w-0">
                <p className="text-[11px] font-medium text-white/80 leading-none mb-0.5">
                  {total_count} {total_count === 1 ? "item" : "items"} in cart
                </p>
                <p className="text-sm font-bold leading-none truncate">
                  {cartDetailsShortSelector.data &&
                    cartDetailsShortSelector.data.foodNames
                      .map((name) => name)
                      .join(", ")}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {/* <span className="font-extrabold text-base">
                  ₹{cartDetailsShortSelector.data.totalCartCount}
                </span> */}
                <ChevronRight className="w-10 h-10 text-white/70 font-extrabold" />
              </div>
            </button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
