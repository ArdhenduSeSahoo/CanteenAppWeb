import { motion } from "framer-motion";
import { isSameDay } from "../context/contextUtility";
import type { DaysOfWeekItem } from "../models/DatesOfWeek";
import {
  useAppDispatchEmployeeDetails,
  useAppSelectorEmployeeDetails,
} from "../store/hooks/EmployeeDataHooks";
import { set_SelectedDate } from "../store/slices/employeeSlice/DatesOfWeekSlice";
import { getItemDetails } from "../store/slices/employeeSlice/ItemListDetailSlice";
import { selectDatesOfWeek_employee } from "../store/selectors/EmployeeItemDataSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";
import { selectUserProfile } from "../store/selectors/userProfileSelector";

export interface DateCompProp {
  day: DaysOfWeekItem;
  firstActiveDay: DaysOfWeekItem | null | undefined;
  keyP: number;
  foodTypeId: number;
}
export default function DateStripDataComp(prop: DateCompProp) {
  const dispatch = useAppDispatchEmployeeDetails();
  const datesOfWeek = useAppSelectorEmployeeDetails(selectDatesOfWeek_employee);
  const isSelected = isSameDay(
    prop.day.dateOnly,
    new Date(datesOfWeek.selectedDate ?? "")
  );
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  const isToday = isSameDay(
    prop.firstActiveDay?.dateOnly || new Date().toISOString().split("T")[0],
    new Date(prop.day.dateOnly)
  );
  const isWeekend =
    prop.day.isActiveDay &&
    ![0, 6].includes(new Date(prop.day.dateOnly).getDay());
  function dateClicked(day: DaysOfWeekItem) {
    //setSelectedDate(day.dateOnly ? new Date(day.dateOnly) : new Date());

    (async () => {
      dispatch(
        set_SelectedDate({
          selectedDate: day.dateOnly
            ? new Date(day.dateOnly).toISOString()
            : new Date().toISOString(),
          selectedDate_API_format: day.dateFull,
        })
      );
    })();
    (async () => {
      dispatch(
        getItemDetails({
          userid: profile?.id || 0,
          foodTypeId: prop.foodTypeId || 1,
          userSelectedDayFull: day.dateFull || "",
        })
      );
    })();
  }

  return (
    <motion.button
      key={prop.keyP}
      onClick={() => dateClicked(prop.day)}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      className={`relative flex flex-col items-center shrink-0 w-[52px] rounded-2xl py-1 px-2 border transition-colors duration-150 ${
        isSelected
          ? "bg-orange-500 border-orange-500 shadow-md shadow-orange-200"
          : isToday
          ? "bg-orange-50 dark:bg-orange-900/20 border-orange-300 dark:border-orange-700"
          : isWeekend
          ? "bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700"
          : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:border-orange-200 hover:bg-orange-50 dark:hover:bg-gray-700"
      }`}
    >
      {isSelected && (
        <motion.div
          layoutId="date-selected-bg"
          className="absolute inset-0 bg-orange-500 rounded-2xl"
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 28,
          }}
        />
      )}

      <span
        className={`relative text-[10px] font-semibold uppercase tracking-wide ${
          isSelected
            ? "text-orange-100"
            : isWeekend
            ? "text-orange-400"
            : "text-gray-400 dark:text-gray-500"
        }`}
      >
        {prop.day.daysOfWeekName}
      </span>

      <span
        className={`relative text-sm font-semibold leading-tight ${
          isSelected
            ? "text-white"
            : isToday
            ? "text-orange-500"
            : "text-gray-800 dark:text-gray-100"
        }`}
      >
        {prop.day.dateShort}
      </span>

      <span
        className={`relative text-[10px] font-medium ${
          isSelected ? "text-orange-100" : "text-gray-400 dark:text-gray-500"
        }`}
      >
        {prop.day.monthName}
      </span>

      {isToday && (
        <span className="relative mt-0.5 w-1 h-1 bg-orange-400 rounded-full" />
      )}
    </motion.button>
  );
}
