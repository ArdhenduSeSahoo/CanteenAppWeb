import { createSlice } from "@reduxjs/toolkit";
import type {
  CartDetailShort,
  CartDetailShortReqResModel,
} from "../../../models/CartDetailsModel";

const initModel: CartDetailShortReqResModel = {
  data: null,
  isLoading: true,
};

const cartDetailShortSlice = createSlice({
  name: "CartDetailShortSlice",
  initialState: initModel,
  reducers: {
    getCartDetailShort: (
      state,
      action: {
        payload: {
          userID: number;
        };
      }
    ) => {
      state.isLoading = true;
      state.data = null;
    },
    getCartDetailShortSuccess: (
      state,
      action: { payload: CartDetailShort }
    ) => {
      if (action.payload != null) {
        state.isLoading = false;
        state.data = action.payload;
      }
    },
  },
});

export default cartDetailShortSlice.reducer;

export const { getCartDetailShort, getCartDetailShortSuccess } =
  cartDetailShortSlice.actions;
