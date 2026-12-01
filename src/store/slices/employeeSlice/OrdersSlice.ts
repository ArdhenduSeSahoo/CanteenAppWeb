import { createSlice } from "@reduxjs/toolkit";
import type {
  AllOrdersModel,
  AllOrdersReqResModel,
} from "../../../models/OrdersModel";

const initModel: AllOrdersReqResModel = {
  data: null,
  isLoading: false,
  error: null,
  isCancelLoading: false,
  cancelError: null,
};

const ordersSlice = createSlice({
  name: "OrdersSlice",
  initialState: initModel,
  reducers: {
    getAllOrders: (
      state,
      action: {
        payload: {
          userID: number;
          showAllOrder: boolean;
        };
      }
    ) => {
      void action.payload;
      state.isLoading = true;
      state.error = null;
    },
    getAllOrdersSuccess: (state, action: { payload: AllOrdersModel }) => {
      state.isLoading = false;
      state.data = action.payload;
    },
    getAllOrdersError: (state, action: { payload: string }) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    cancelOrder: (
      state,
      action: {
        payload: {
          userID: number;
          orderID: string;
        };
      }
    ) => {
      void action.payload;
      state.isCancelLoading = true;
      state.cancelError = null;
    },
    cancelOrderSuccess: (state) => {
      state.isCancelLoading = false;
    },
    cancelOrderError: (state, action: { payload: string }) => {
      state.isCancelLoading = false;
      state.cancelError = action.payload;
    },
  },
});

export default ordersSlice.reducer;

export const {
  getAllOrders,
  getAllOrdersSuccess,
  getAllOrdersError,
  cancelOrder,
  cancelOrderSuccess,
  cancelOrderError,
} = ordersSlice.actions;
