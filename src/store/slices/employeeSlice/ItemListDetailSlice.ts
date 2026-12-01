import { createSlice } from "@reduxjs/toolkit";
import {
  type AddToCartReqResModel,
  type ItemDetailsReqResModel,
} from "../../../models/ItemDetails";

const initialModel: ItemDetailsReqResModel = {
  data: null,
  isLoading: false,
  errors: null,
};

const employeeItemListSlice = createSlice({
  name: "ItemListDetails",
  initialState: initialModel,
  reducers: {
    getItemDetails: (
      state,
      action: {
        payload: {
          userid: number | null;
          foodTypeId: number | null;
          userSelectedDayFull: string | undefined;
        };
      }
    ) => {
      state.isLoading = true;
      state.data = null;
      state.errors = null;
    },
    getItemDetailsSuccessAction: (
      state,
      action: { payload: ItemDetailsReqResModel }
    ) => {
      state.data = action.payload.data;
      state.isLoading = false;
      state.errors = action.payload.errors;
    },
    getItemDetailsErrorAction: (
      state,
      action: { payload: ItemDetailsReqResModel }
    ) => {
      state.data = null;
      state.isLoading = false;
      state.errors = action.payload.errors;
    },
    addItemToCart: (
      state,
      action: {
        payload: {
          userID: number;
          foodId: number;
          foodType: number;
          userSelectedDayFull: string;
        };
      }
    ) => {
      // if (state.data) {
      //   const foodItem = state.data.foods.find(
      //     (food) => food.id === action.payload.foodId
      //   );
      //   if (foodItem) {
      //     foodItem.foodCountInCart = action.payload.count;
      //   }
      // }
    },
    addItemToCartSuccessAction: (
      state,
      action: { payload: AddToCartReqResModel }
    ) => {
      try {
        state.data?.foods.forEach((food) => {
          if (food.id === action.payload.foodID) {
            food.foodCountInCart = action.payload.food_quantity;
          }
        });
        if (state.data != null && state.data != undefined) {
          state.data!.totalCountForSelectedDay = action.payload.total_quantity;
          state.data!.cartItemCount = action.payload.total_quantity_cart;
        }
      } catch (error) {}
    },
    addItemToCartErrorAction: (
      state,
      action: { payload: { error: string } }
    ) => {
      try {
        // state.data?.foods.forEach((food) => {
        //   if (food.id === action.payload.foodID) {
        //     food.foodCountInCart = action.payload.food_quantity;
        //   }
        // });
        // if (state.data != null && state.data != undefined) {
        //   state.data!.totalCountForSelectedDay = action.payload.total_quantity;
        //   state.data!.cartItemCount = action.payload.total_quantity_cart;
        // }
        state.errors = action.payload.error;
      } catch (error) {}
    },
    addItemToCartClearErrorAction: (
      state,
      action: { payload: { error: string } }
    ) => {
      try {
        // state.data?.foods.forEach((food) => {
        //   if (food.id === action.payload.foodID) {
        //     food.foodCountInCart = action.payload.food_quantity;
        //   }
        // });
        // if (state.data != null && state.data != undefined) {
        //   state.data!.totalCountForSelectedDay = action.payload.total_quantity;
        //   state.data!.cartItemCount = action.payload.total_quantity_cart;
        // }
        state.errors = action.payload.error;
      } catch (error) {}
    },
    removeItemFromCart: (
      state,
      action: {
        payload: {
          userID: number;
          foodId: number;
          cartId: number;
          foodTypeId: number;
          userSelectedDayFull: string;
        };
      }
    ) => {
      // if (state.data) {
      //   const foodItem = state.data.foods.find(
      //     (food) => food.id === action.payload.foodId
      //   );
      //   if (foodItem) {
      //     foodItem.foodCountInCart = action.payload.count;
      //   }
      // }
    },
    removeItemFromCartSuccessAction: (
      state,
      action: { payload: AddToCartReqResModel }
    ) => {
      try {
        state.data?.foods.forEach((food) => {
          if (food.id === action.payload.foodID) {
            food.foodCountInCart = action.payload.food_quantity;
          }
        });
        if (state.data != null && state.data != undefined) {
          state.data!.totalCountForSelectedDay = action.payload.total_quantity;
          state.data!.cartItemCount = action.payload.total_quantity_cart;
        }
      } catch (error) {}
    },
  },
});

export default employeeItemListSlice.reducer;
export const {
  getItemDetails,
  getItemDetailsSuccessAction,
  getItemDetailsErrorAction,
  addItemToCart,
  addItemToCartSuccessAction,
  addItemToCartClearErrorAction,
  addItemToCartErrorAction,
  removeItemFromCart,
  removeItemFromCartSuccessAction,
} = employeeItemListSlice.actions;
