import { Plus, Minus, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ImageLoader from "./ImageLoader";
import type { FoodsItemModel } from "../models/ItemDetails";
import { Image_Base_URL } from "../constants/api";
import {
  useAppDispatchEmployeeDetails,
  useAppSelectorEmployeeDetails,
} from "../store/hooks/EmployeeDataHooks";
import {
  addItemToCart,
  removeItemFromCart,
} from "../store/slices/employeeSlice/ItemListDetailSlice";
import { useEffect } from "react";
import { selectDatesOfWeek_employee } from "../store/selectors/EmployeeItemDataSelector";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";

interface Props {
  foods: FoodsItemModel | null;
  showAddBtn: boolean;
  index?: number;
}

export default function MenuItemCard(props: Props) {
  // const { addToCart, incrementItem, decrementItem, getItemCount } = useCart();
  const count = props.foods?.foodCountInCart || 0;
  const dispatch = useAppDispatchEmployeeDetails();
  const datesOfWeek = useAppSelectorEmployeeDetails(selectDatesOfWeek_employee);
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  useEffect(() => {});
  // This effect runs whenever the food item changes, ensuring the count is updated
  function handleAddToCart() {
    if (props.foods) {
      dispatch(
        addItemToCart({
          userID: profile?.id || 0, // Replace with actual user ID
          foodId: props.foods.id,
          foodType: props.foods.foodTypeId,
          userSelectedDayFull: datesOfWeek.selectedDate_API_Format ?? "", // Example date format
        })
      );
    }
  }

  function handleRemoveFromCart() {
    if (props.foods) {
      dispatch(
        removeItemFromCart({
          userID: profile?.id || 0, // Replace with actual user ID
          foodId: props.foods.id,
          userSelectedDayFull: datesOfWeek.selectedDate_API_Format ?? "", // Example date format
          cartId: props.foods.foodInCartID,
          foodTypeId: props.foods.foodTypeId,
        })
      );
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.35,
        delay: (props.index ?? 0) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5, boxShadow: "0 16px 40px rgba(249,115,22,0.18)" }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-orange-50 dark:border-gray-700 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Image with skeleton loader */}
      <div className="relative">
        <ImageLoader
          src={Image_Base_URL + props.foods?.imageUrl}
          alt={props.foods?.name ?? ""}
          className="w-full h-44"
        />
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: (props.index ?? 0) * 0.06 + 0.2 }}
          className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1 text-xs font-semibold text-amber-600"
        >
          <Star className="w-3 h-3 fill-amber-400 stroke-amber-400" />
          {props.foods?.rating}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-snug">
            {props.foods?.name}
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 line-clamp-2">
            {props.foods?.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50 dark:border-gray-700">
          <span className="font-bold text-gray-900 dark:text-gray-100 text-base">
            ₹{props.foods?.price}
          </span>
          {props.showAddBtn && (
            <AnimatePresence mode="wait">
              {props.foods && props.foods.foodCountInCart === 0 ? (
                <motion.button
                  key="add"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  whileTap={{ scale: 0.88 }}
                  onClick={() => handleAddToCart()}
                  className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-150"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </motion.button>
              ) : (
                <motion.div
                  key="counter"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center gap-0.5 bg-orange-500 rounded-full overflow-hidden"
                >
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleRemoveFromCart()}
                    className="text-white hover:bg-orange-600 px-2 py-1.5 transition-colors duration-150"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </motion.button>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={count}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="text-white text-xs font-bold min-w-[20px] text-center"
                    >
                      {props.foods?.foodCountInCart}
                    </motion.span>
                  </AnimatePresence>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleAddToCart()}
                    className="text-white hover:bg-orange-600 px-2 py-1.5 transition-colors duration-150"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </motion.div>
  );
}
