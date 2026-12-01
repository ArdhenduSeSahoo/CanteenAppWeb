import type { TypedUseSelectorHook } from "react-redux";
import { useDispatch, useSelector, useStore } from "react-redux";
import type {
  AppDispatchEmployeeDetails,
  EmployeeStore,
  RootStateEmployeeDetails,
} from "../stores/employeeStore";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatchEmployeeDetails: () => AppDispatchEmployeeDetails =
  useDispatch;
export const useAppSelectorEmployeeDetails: TypedUseSelectorHook<RootStateEmployeeDetails> =
  useSelector;
export const useAppStoreEmployeeDetails: () => EmployeeStore = useStore;
