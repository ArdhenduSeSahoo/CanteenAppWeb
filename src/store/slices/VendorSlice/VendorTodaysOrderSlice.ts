import { createSlice } from "@reduxjs/toolkit";
import type { TodaysOrdersItemDetailsModel } from "../../../models/VenderModel/TodaysOrderModel";

export type FoodTypeFilter = 1 | 2 | 3 | 5; // 1=Breakfast,2=Lunch,3=Snacks,5=Dinner

export interface VendorTodaysOrderState {
  data: TodaysOrdersItemDetailsModel | null;
  isLoading: boolean;
  error: string | null;
  selectedFoodType: FoodTypeFilter;
  searchKey: string;
}

const initState: VendorTodaysOrderState = {
  data: null,
  isLoading: false,
  error: null,
  selectedFoodType: 1,
  searchKey: "",
};

const vendorTodaysOrderSlice = createSlice({
  name: "VendorTodaysOrderSlice",
  initialState: initState,
  reducers: {
    getTodaysOrders: (
      state,
      action: { payload: { foodType: FoodTypeFilter; searchKey: string } }
    ) => {
      state.isLoading = true;
      state.error = null;
      state.selectedFoodType = action.payload.foodType;
      state.searchKey = action.payload.searchKey;
    },
    getTodaysOrdersSuccess: (
      state,
      action: { payload: TodaysOrdersItemDetailsModel }
    ) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = null;
    },
    getTodaysOrdersError: (state, action: { payload: string }) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    refreshTodaysFoodOrderCache: () => {},
    markOrderCompleted: (state, action: { payload: string }) => {
      if (state.data) {
        const order = state.data.foodOrders.find(
          (o) => o.foodOrderId === action.payload
        );
        if (order) order.isCompleted = true;
      }
    },
  },
});

export default vendorTodaysOrderSlice.reducer;
export const {
  getTodaysOrders,
  getTodaysOrdersSuccess,
  getTodaysOrdersError,
  refreshTodaysFoodOrderCache,
  markOrderCompleted,
} = vendorTodaysOrderSlice.actions;
