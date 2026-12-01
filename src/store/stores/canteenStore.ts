import { combineReducers, configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import userProfileSlice from "../slices/employeeSlice/UserProfileSlice";
import vendorDashboardSlice from "../slices/VendorSlice/VendorDashboardSlice";
import vendorTodaysOrderSlice from "../slices/VendorSlice/VendorTodaysOrderSlice";
import { RootSagaCanteenDetails } from "../sagas/CanteenSagas/RootSagaCanteenDetails";

const canteenReducerList = combineReducers({
  userProfile: userProfileSlice,
  vendorDashboard: vendorDashboardSlice,
  vendorTodaysOrder: vendorTodaysOrderSlice,
});

const canteenSagaMiddleware = createSagaMiddleware();

export const canteenStore = configureStore({
  reducer: canteenReducerList,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(canteenSagaMiddleware),
});

canteenSagaMiddleware.run(RootSagaCanteenDetails);

// Types
export type CanteenStore = typeof canteenStore;
export type RootStateCanteenDetails = ReturnType<CanteenStore["getState"]>;
export type AppDispatchCanteenDetails = CanteenStore["dispatch"];
