import { useAppDispatchEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import DateStrip from "../components/DateStrip";
import ItemSection from "../components/ItemSection";
import { getDatesOfWeek } from "../store/slices/employeeSlice/DatesOfWeekSlice";
import { useEffect } from "react";
import { getCartDetailShort } from "../store/slices/employeeSlice/CartDetailShortSlice";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";

export default function LunchPage() {
  const { profile } = useAppSelectorUserProfile(selectUserProfile);
  const meta = {
    title: "Lunch",
    desc: "Wholesome midday meals to keep you energized",
    emoji: "☀️",
  };
  const dispatchDateOfWeek = useAppDispatchEmployeeDetails();

  useEffect(() => {
    (async () => {
      dispatchDateOfWeek(
        getDatesOfWeek({ userId: profile?.id || 0, foodTypeId: 2 })
      );
    })();
    (async () => {
      dispatchDateOfWeek(getCartDetailShort({ userID: profile?.id || 0 }));
    })();
    (async () => {
      // dispatchDateOfWeek(
      //   getItemDetails({
      //     userid: profile?.id || 0,
      //     foodTypeId: 2,
      //     userSelectedDayFull: "",
      //   })
      // );
    })();
  });
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border-b border-orange-100 dark:border-gray-700 top-[58px] z-40 rounded-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{meta?.emoji}</span>
                {
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {meta?.title}
                  </h1>
                }
              </div>
              {
                <>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
                    {meta.desc}
                  </p>
                  <p className="text-xs text-orange-500 font-medium mt-1">
                    {10} items available
                  </p>
                </>
              }
            </div>
            <DateStrip />
          </div>
        </div>
        <ItemSection />
      </div>
    </>
  );
}
