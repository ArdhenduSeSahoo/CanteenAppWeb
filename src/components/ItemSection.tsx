import MenuItemCardSkeleton from "./MenuItemCardSkeleton";
import MenuItemCard from "./MenuItemCard";
import {
  useAppDispatchEmployeeDetails,
  useAppSelectorEmployeeDetails,
} from "../store/hooks/EmployeeDataHooks";
import { selectItemDetailList_employee } from "../store/selectors/EmployeeItemDataSelector";
import { toast, ToastContainer } from "react-toastify";
import { addItemToCartClearErrorAction } from "../store/slices/employeeSlice/ItemListDetailSlice";
import { useEffect } from "react";

export default function ItemSection() {
  // const [loading, setLoading] = useState(true);
  const SKELETON_COUNT = 6;

  const {
    errors: apierrors,
    isLoading,
    data: itemListData,
  } = useAppSelectorEmployeeDetails(selectItemDetailList_employee);
  const dispatch = useAppDispatchEmployeeDetails();
  // const SelectorDateOfWeek= useAppSelectorEmployeeDetails(
  //   selectDatesOfWeek_employee
  // );

  // Simulate a brief loading phase whenever the category changes
  // useEffect(() => {
  //   setLoading(true);
  //   const timer = setTimeout(() => setLoading(false), 700);
  //   //dispatchDateOfWeek(getDatesOfWeek());
  //   //console.log("getDatesOfWeek action dispatched from BreakfastPage");
  //   return () => clearTimeout(timer);
  // }, []);
  useEffect(() => {
    if (apierrors && apierrors?.length > 0) {
      // setTimeout(() => {
      toast.error(apierrors.split("---")[0]);
      // }, 100);

      dispatch(addItemToCartClearErrorAction({ error: "" }));
    }
  }, [apierrors, dispatch]);
  // if (itemListDetailsSelector.errors?.length > 0) {
  //   setTimeout(() => {
  //     toast.error(itemListDetailsSelector.errors.split("---")[0]);
  //   }, 100);

  //   dispatch(addItemToCartClearErrorAction({ error: "" }));
  // }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-7 pt-4">
      {isLoading &&
        Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <MenuItemCardSkeleton key={i} />
        ))}
      {!isLoading &&
        (itemListData === null || itemListData?.foods.length === 0) && (
          <div className="col-span-full text-center py-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No items available
            </p>
          </div>
        )}
      {!isLoading &&
        (itemListData?.foods.length ?? 0) > 0 &&
        itemListData?.foods.map((food, i) => (
          <MenuItemCard
            key={food.id}
            index={i}
            foods={food}
            showAddBtn={itemListData.showAddBtn}
          />
        ))}
      <ToastContainer />
    </div>
  );
}
