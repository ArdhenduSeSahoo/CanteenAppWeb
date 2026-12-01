import { createSlice } from "@reduxjs/toolkit";
import type { VendorDashboardModel } from "../../../models/VenderModel/DashboardModel";

export type OrderDateType = 1 | 2 | 3; // 1=Today, 2=Tomorrow, 3=All

export interface VendorDashboardState {
  data: VendorDashboardModel | null;
  isLoading: boolean;
  error: string | null;
  selectedDateType: OrderDateType;
}

const initState: VendorDashboardState = {
  data: null,
  isLoading: false,
  error: null,
  selectedDateType: 1,
};

const vendorDashboardSlice = createSlice({
  name: "VendorDashboardSlice",
  initialState: initState,
  reducers: {
    getDashboardDetails: (state, action: { payload: OrderDateType }) => {
      state.isLoading = true;
      state.error = null;
      state.selectedDateType = action.payload;
    },
    getDashboardDetailsSuccess: (
      state,
      action: { payload: VendorDashboardModel }
    ) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    getDashboardDetailsError: (state, action: { payload: string }) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export default vendorDashboardSlice.reducer;
export const {
  getDashboardDetails,
  getDashboardDetailsSuccess,
  getDashboardDetailsError,
} = vendorDashboardSlice.actions;
