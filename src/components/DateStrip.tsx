import { useRef, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { selectDatesOfWeek_employee } from "../store/selectors/EmployeeItemDataSelector";
import { useAppSelectorEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import DateStripDataComp from "./DateStripDataComp";
import { isSameDay } from "../context/contextUtility";
import ItemCounterForADay from "./ItemCounterForADay";

export default function DateStrip() {
  const datesOfWeek = useAppSelectorEmployeeDetails(selectDatesOfWeek_employee);
  const scrollRef = useRef<HTMLDivElement>(null);
  const firstActiveDay = datesOfWeek.firstDayOfWeeks;
  // datesOfWeek.data?.daysOfWeek.find(
  //   (d) => d.isActiveDay
  // );

  useEffect(() => {
    if (
      !datesOfWeek.isLoading &&
      datesOfWeek.data &&
      datesOfWeek.data?.daysOfWeek.length >= 0
    ) {
      const idx = datesOfWeek.data?.daysOfWeek.findIndex((d) =>
        isSameDay(
          d.dateOnly,
          new Date(datesOfWeek.selectedDate ?? new Date().toISOString())
        )
      );
      if (idx < 0 || !scrollRef.current) return;
      const pill = scrollRef.current.children[idx] as HTMLElement;
      if (pill) {
        pill.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      }
    }
    // setSelectedDate(
    //   firstActiveDay?.dateOnly ? new Date(firstActiveDay.dateOnly) : new Date()
    // );
  }, [datesOfWeek]);

  return (
    <div className=" dark:bg-gray-900/70 backdrop-blur-sm border-b border-orange-100 dark:border-gray-700 z-40">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex items-center gap-2 pt-3 pb-1.5">
          <CalendarDays className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Select Date
          </span>
          <span className="ml-auto text-xs font-medium text-orange-500 shrink-0 pr-1">
            {datesOfWeek.selectedDate &&
              new Date(datesOfWeek.selectedDate).toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
          </span>
        </div>
        {datesOfWeek.isLoading && (
          <div className="flex gap-2 overflow-x-auto pb-3 pt-2 scrollbar-hide">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center shrink-0 w-[52px] h-[62px] rounded-2xl py-1 px-2 border bg-gray-100 dark:bg-gray-800 border-gray-100 dark:border-gray-700 gap-2"
              >
                <div className="skeleton h-4 w-3/4 rounded-lg" />
                <div className="skeleton h-4 w-3/4 rounded-lg " />
                <div className="skeleton h-4 w-3/4 rounded-lg " />
              </div>
            ))}
          </div>
        )}
        {!datesOfWeek.isLoading &&
          datesOfWeek.data &&
          datesOfWeek.data.daysOfWeek.length === 0 && (
            <div className="text-sm text-gray-500 py-2">
              No available dates found.
            </div>
          )}
        {!datesOfWeek.isLoading &&
          datesOfWeek.data &&
          datesOfWeek.data.daysOfWeek.length > 0 && (
            /* Scrollable date pills */
            <div
              ref={scrollRef}
              className="flex gap-2 overflow-x-auto pb-3 pt-2 pl-2 scrollbar-hide"
              style={{ scrollbarWidth: "none" }}
            >
              {datesOfWeek.data?.daysOfWeek.map((day, i) => (
                <DateStripDataComp
                  key={i}
                  keyP={i}
                  day={day}
                  firstActiveDay={firstActiveDay}
                  foodTypeId={datesOfWeek.foodTypeId ?? 1}
                />
              ))}
            </div>
          )}
        <ItemCounterForADay />
      </div>
    </div>
  );
}
