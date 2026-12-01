import { createSlice } from "@reduxjs/toolkit";
import type {
  CartItemListModel,
  CartItemListReqResModel,
} from "../../../models/CartDetailsModel";

const initModel: CartItemListReqResModel = {
  data: null,
  isLoading: true,
  isPlaceOrderLoading: false,
  isPlaceOrderSuccess: false,
  placeOrderError: null,
};

function updateCartItemQuantity(
  state: CartItemListReqResModel,
  itemID: number,
  direction: "increase" | "decrease"
) {
  if (!state.data) return;

  const mealGroups = [
    state.data.breakFastFoodOrders,
    state.data.lunchFoodOrders,
    state.data.snacksFoodOrders,
    state.data.dinnerFoodOrders,
  ];

  for (const items of mealGroups) {
    const item = items.find((cartItem) => cartItem.id === itemID);
    if (!item) continue;

    const nextQuantity =
      direction === "increase" ? item.quantity + 1 : item.quantity - 1;
    item.quantity = Math.max(0, nextQuantity);
    item.totalPrice = item.employeePrice * item.quantity;
    break;
  }
}

const cartItemListSlice = createSlice({
  name: "CartItemListSlice",
  initialState: initModel,
  reducers: {
    getCartItemList: (
      state,
      action: {
        payload: {
          userID: number;
        };
      }
    ) => {
      void action.payload.userID;
      state.isLoading = true;
    },
    getCartItemListSuccess: (state, action: { payload: CartItemListModel }) => {
      state.isLoading = false;
      state.data = action.payload;
    },
    deleteCartItem: (
      state,
      action: {
        payload: {
          userID: number;
          itemID: number;
        };
      }
    ) => {
      void state;
      void action.payload.userID;
      void action.payload.itemID;
    },
    deleteCartItemSuccess: (
      state,
      action: {
        payload: {
          itemID: number;
        };
      }
    ) => {
      state.isLoading = false;
      if (!state.data) return;

      state.data.breakFastFoodOrders = state.data.breakFastFoodOrders.filter(
        (item) => item.id !== action.payload.itemID
      );
      state.data.lunchFoodOrders = state.data.lunchFoodOrders.filter(
        (item) => item.id !== action.payload.itemID
      );
      state.data.snacksFoodOrders = state.data.snacksFoodOrders.filter(
        (item) => item.id !== action.payload.itemID
      );
      state.data.dinnerFoodOrders = state.data.dinnerFoodOrders.filter(
        (item) => item.id !== action.payload.itemID
      );
      state.data.outOfStockOrders = state.data.outOfStockOrders.filter(
        (item) => item.id !== action.payload.itemID
      );
      state.data.cartItemCount = Math.max(0, state.data.cartItemCount - 1);
    },
    increaseCartItem: (
      state,
      action: {
        payload: {
          userID: number;
          itemID: number;
        };
      }
    ) => {
      void state;
      void action.payload.userID;
      void action.payload.itemID;
    },
    increaseCartItemSuccess: (
      state,
      action: {
        payload: {
          itemID: number;
        };
      }
    ) => {
      updateCartItemQuantity(state, action.payload.itemID, "increase");
    },
    decreaseCartItem: (
      state,
      action: {
        payload: {
          userID: number;
          itemID: number;
        };
      }
    ) => {
      void state;
      void action.payload.userID;
      void action.payload.itemID;
    },
    decreaseCartItemSuccess: (
      state,
      action: {
        payload: {
          itemID: number;
        };
      }
    ) => {
      updateCartItemQuantity(state, action.payload.itemID, "decrease");
    },
    placeOrder: (
      state,
      action: {
        payload: {
          userID: number;
        };
      }
    ) => {
      void action.payload.userID;
      state.isPlaceOrderLoading = true;
      state.isPlaceOrderSuccess = false;
      state.placeOrderError = null;
    },
    placeOrderSuccess: (state) => {
      state.isPlaceOrderLoading = false;
      state.isPlaceOrderSuccess = true;
      state.placeOrderError = null;
    },
    placeOrderError: (state, action: { payload: string }) => {
      state.isPlaceOrderLoading = false;
      state.isPlaceOrderSuccess = false;
      state.placeOrderError = action.payload;
    },
    resetPlaceOrderStatus: (state) => {
      state.isPlaceOrderLoading = false;
      state.isPlaceOrderSuccess = false;
      state.placeOrderError = null;
    },
  },
});

export default cartItemListSlice.reducer;

export const {
  getCartItemList,
  getCartItemListSuccess,
  deleteCartItem,
  deleteCartItemSuccess,
  increaseCartItem,
  increaseCartItemSuccess,
  decreaseCartItem,
  decreaseCartItemSuccess,
  placeOrder,
  placeOrderSuccess,
  placeOrderError,
  resetPlaceOrderStatus,
} =
  cartItemListSlice.actions;
