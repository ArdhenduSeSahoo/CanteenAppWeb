import type { TypedUseSelectorHook } from "react-redux";
import { useDispatch, useSelector, useStore } from "react-redux";
import type {
  AppDispatchCanteenDetails,
  CanteenStore,
  RootStateCanteenDetails,
} from "../stores/canteenStore";

// Use these hooks inside any component wrapped by the canteenStore Provider.
export const useAppDispatchCanteenDetails: () => AppDispatchCanteenDetails =
  useDispatch;
export const useAppSelectorCanteenDetails: TypedUseSelectorHook<RootStateCanteenDetails> =
  useSelector;
export const useAppStoreCanteenDetails: () => CanteenStore = useStore;
