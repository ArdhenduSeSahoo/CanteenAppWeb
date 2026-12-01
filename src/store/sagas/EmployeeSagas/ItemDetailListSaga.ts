import { call, delay, put, takeLatest } from "redux-saga/effects";
import {
  ItemListDetails_addItemToCart_SagaActionKeys,
  ItemListDetails_getItemDetails_SagaActionKeys,
  ItemListDetails_removeItemToCart_SagaActionKeys,
} from "../../../constants/SagaActionKeys";
import { type AxiosError, type AxiosResponse } from "axios";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import type {
  AddToCartReqResModel,
  ItemDetailsModel,
} from "../../../models/ItemDetails";
import {
  addItemToCartErrorAction,
  addItemToCartSuccessAction,
  getItemDetailsErrorAction,
  getItemDetailsSuccessAction,
  removeItemFromCartSuccessAction,
} from "../../slices/employeeSlice/ItemListDetailSlice";
import { getCartDetailShort } from "../../slices/employeeSlice/CartDetailShortSlice";

function* getItemDetailsSaga(action: {
  payload: {
    userid: number;
    foodTypeId: number;
    userSelectedDayFull: string;
  };
}) {
  //console.log("getItemDetailsSaga triggered");
  //console.log("getItemDetailsSaga triggered with payload:", action.payload);
  try {
    const apiresult: AxiosResponse<ItemDetailsModel> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.getItemDetailsEndPoint,
      {
        UserId: action.payload.userid,
        UserSelectedDayFull: action.payload.userSelectedDayFull,
        FoodType: action.payload.foodTypeId,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield delay(50); // Simulate loading delay
      yield put(
        getItemDetailsSuccessAction({ data: apiresult.data, errors: null })
      );
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
      yield put(
        getItemDetailsErrorAction({ data: null, errors: apiresult.message })
      );
    }
  } catch (error) {
    console.error("Error in getItemDetailsSaga:", error);
  }
}

function* addItemToCartSaga(action: {
  payload: {
    userID: number;
    foodId: number;
    foodType: number;
    userSelectedDayFull: string;
  };
}) {
  try {
    const apiresult: AxiosResponse<AddToCartReqResModel> | AxiosError =
      yield call(Api_Get_Call, ApiEndpoints.addItemToCart, {
        userId: action.payload.userID,
        userSelectedDayFull: action.payload.userSelectedDayFull,
        foodType: action.payload.foodType,
        foodId: action.payload.foodId,
      });

    if (isAxiosResponse(apiresult)) {
      //yield delay(50); // Simulate loading delay
      const str = apiresult.data.error;
      if (!str || str.trim().length === 0) {
        yield put(addItemToCartSuccessAction(apiresult.data));
        yield put(getCartDetailShort({ userID: action.payload.userID }));
      } else {
        yield put(
          addItemToCartErrorAction({ error: str + "---" + Math.random() })
        );
      }
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult);
    }
  } catch (error) {
    console.error("Error in addItemToCartSaga:", error);
  }
}

function* removeItemFromCartSaga(action: {
  payload: {
    userID: number;
    foodId: number;
    cartId: number;
    foodTypeId: number;
    userSelectedDayFull: string;
  };
}) {
  try {
    const apiresult: AxiosResponse<AddToCartReqResModel> | AxiosError =
      yield call(Api_Get_Call, ApiEndpoints.removeItemFromCart, {
        userId: action.payload.userID,
        userSelectedDayFull: action.payload.userSelectedDayFull,
        foodId: action.payload.foodId,
        cartId: action.payload.cartId,
        foodTypeId: action.payload.foodTypeId,
      });

    if (isAxiosResponse(apiresult)) {
      //yield delay(50); // Simulate loading delay
      const str = apiresult.data.error;
      if (!str || str.trim().length === 0) {
        yield put(removeItemFromCartSuccessAction(apiresult.data));
        yield put(getCartDetailShort({ userID: action.payload.userID }));
      } else {
        console.error(str);
      }
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
    }
  } catch (error) {
    console.error("Error in removeItemToCartSaga:", error);
  }
}

export function* getItemDetailsSagaWatcher() {
  yield takeLatest(
    ItemListDetails_getItemDetails_SagaActionKeys as never,
    getItemDetailsSaga
  );
}

export function* addItemToCartSagaWatcher() {
  yield takeLatest(
    ItemListDetails_addItemToCart_SagaActionKeys as never,
    addItemToCartSaga
  );
}
export function* removeItemToCartSagaWatcher() {
  yield takeLatest(
    ItemListDetails_removeItemToCart_SagaActionKeys as never,
    removeItemFromCartSaga
  );
}
