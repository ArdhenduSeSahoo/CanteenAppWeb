import type { RootStateCanteenDetails } from "../stores/canteenStore";

export const selectUserProfile_canteen = (state: RootStateCanteenDetails) =>
  state.userProfile;

export const selectVendorDashboard = (state: RootStateCanteenDetails) =>
  state.vendorDashboard;

export const selectVendorTodaysOrder = (state: RootStateCanteenDetails) =>
  state.vendorTodaysOrder;
