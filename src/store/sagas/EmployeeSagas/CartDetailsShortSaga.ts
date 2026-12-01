import { call, put, takeLatest } from "redux-saga/effects";
import { ItemListDetails_getCartDetailShort_SagaActionKeys } from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import type { CartDetailShort } from "../../../models/CartDetailsModel";
import { getCartDetailShortSuccess } from "../../slices/employeeSlice/CartDetailShortSlice";

function* getCartDetailShort(action: {
  payload: {
    userID: number;
  };
}) {
  try {
    const apiresult: AxiosResponse<CartDetailShort> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.getCartDetailShort,
      {
        userId: action.payload.userID,
      }
    );
    //console.log(apiresult);
    if (isAxiosResponse(apiresult)) {
      //yield delay(50); // Simulate loading delay

      yield put(getCartDetailShortSuccess(apiresult.data));
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
    }
  } catch (error) {
    console.error("Error in addItemToCartSaga:", error);
  }
}

export function* getCartDetailShortSagaWatcher() {
  yield takeLatest(
    ItemListDetails_getCartDetailShort_SagaActionKeys as never,
    getCartDetailShort
  );
}
