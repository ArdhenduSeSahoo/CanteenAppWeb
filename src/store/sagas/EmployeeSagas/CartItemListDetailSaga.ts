import { call, delay, put, takeLatest } from "redux-saga/effects";
import {
  CartItemDetails_decreaseCartItem_SagaActionKeys,
  CartItemDetails_deleteCartItem_SagaActionKeys,
  CartItemDetails_increaseCartItem_SagaActionKeys,
  CartItemDetails_placeOrder_SagaActionKeys,
  ItemListDetails_getCartItemList_SagaActionKeys,
} from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import type { CartItemListModel } from "../../../models/CartDetailsModel";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import {
  decreaseCartItemSuccess,
  deleteCartItemSuccess,
  getCartItemList,
  getCartItemListSuccess,
  increaseCartItemSuccess,
  placeOrderError,
  placeOrderSuccess,
} from "../../slices/employeeSlice/CartDetailSlice";
import { getCartDetailShort } from "../../slices/employeeSlice/CartDetailShortSlice";

function* getCartItemListDetails(action: {
  payload: {
    userID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<CartItemListModel> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.getCartItemDetail,
      {
        userId: action.payload.userID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield delay(50); // Simulate loading delay

      yield put(getCartItemListSuccess(apiresult.data));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
      //   yield put(
      //     getItemDetailsErrorAction({ data: null, errors: apiresult.message })
      //   );
    }
  } catch (error) {
    console.error("Error in getItemDetailsSaga:", error);
  }
}

function* deleteCartItemDetails(action: {
  payload: {
    userID: number;
    itemID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<unknown> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.RemoveFromCartById,
      {
        userId: action.payload.userID,
        cartId: action.payload.itemID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(deleteCartItemSuccess({ itemID: action.payload.itemID }));
      yield put(getCartItemList({ userID: action.payload.userID }));
      yield put(getCartDetailShort({ userID: action.payload.userID }));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
    }
  } catch (error) {
    console.error("Error in deleteCartItemDetails:", error);
  }
}

function* increaseCartItemDetails(action: {
  payload: {
    userID: number;
    itemID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<unknown> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.IncreaseQuantityCartByCartId,
      {
        userId: action.payload.userID,
        cartId: action.payload.itemID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(increaseCartItemSuccess({ itemID: action.payload.itemID }));
      yield put(getCartItemList({ userID: action.payload.userID }));
      yield put(getCartDetailShort({ userID: action.payload.userID }));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
    }
  } catch (error) {
    console.error("Error in increaseCartItemDetails:", error);
  }
}

function* decreaseCartItemDetails(action: {
  payload: {
    userID: number;
    itemID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<unknown> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.DecreesFromCartByCartId,
      {
        userId: action.payload.userID,
        cartId: action.payload.itemID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(decreaseCartItemSuccess({ itemID: action.payload.itemID }));
      yield put(getCartItemList({ userID: action.payload.userID }));
      yield put(getCartDetailShort({ userID: action.payload.userID }));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
    }
  } catch (error) {
    console.error("Error in decreaseCartItemDetails:", error);
  }
}

function* placeOrderDetails(action: {
  payload: {
    userID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<unknown> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.CartPlaceOrder,
      {
        userId: action.payload.userID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(placeOrderSuccess());
      yield put(getCartItemList({ userID: action.payload.userID }));
      yield put(getCartDetailShort({ userID: action.payload.userID }));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
      yield put(placeOrderError(apiresult.message));
    }
  } catch (error) {
    console.error("Error in placeOrderDetails:", error);
    yield put(placeOrderError("Unable to place order. Please try again."));
  }
}

export function* getCartItemDetailsSagaWatcher() {
  yield takeLatest(
    ItemListDetails_getCartItemList_SagaActionKeys as never,
    getCartItemListDetails
  );
}

export function* deleteCartItemDetailsSagaWatcher() {
  yield takeLatest(
    CartItemDetails_deleteCartItem_SagaActionKeys as never,
    deleteCartItemDetails
  );
}

export function* increaseCartItemDetailsSagaWatcher() {
  yield takeLatest(
    CartItemDetails_increaseCartItem_SagaActionKeys as never,
    increaseCartItemDetails
  );
}

export function* decreaseCartItemDetailsSagaWatcher() {
  yield takeLatest(
    CartItemDetails_decreaseCartItem_SagaActionKeys as never,
    decreaseCartItemDetails
  );
}

export function* placeOrderDetailsSagaWatcher() {
  yield takeLatest(
    CartItemDetails_placeOrder_SagaActionKeys as never,
    placeOrderDetails
  );
}
