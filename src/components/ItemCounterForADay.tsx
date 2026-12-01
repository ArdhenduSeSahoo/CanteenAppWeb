import React from "react";
import { useAppSelectorEmployeeDetails } from "../store/hooks/EmployeeDataHooks";
import { selectItemDetailList_employee } from "../store/selectors/EmployeeItemDataSelector";

export default function ItemCounterForADay() {
  const itemListDetailsSelector = useAppSelectorEmployeeDetails(
    selectItemDetailList_employee
  );
  return (
    <>
      <div className="flex p-2">
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          Item count :
        </span>
        {itemListDetailsSelector.isLoading && (
          <>
            <div className="skeleton h-4 w-10 rounded-lg" />
          </>
        )}
        {!itemListDetailsSelector.isLoading && (
          <>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              {itemListDetailsSelector.data?.totalCountForSelectedDay}
            </span>
          </>
        )}
      </div>
    </>
  );
}
