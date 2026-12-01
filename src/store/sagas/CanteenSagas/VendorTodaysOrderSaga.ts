import { call, put, takeLatest } from "redux-saga/effects";
import {
  VendorTodaysOrder_getOrders_SagaActionKeys,
  VendorTodaysOrder_refreshCache_SagaActionKeys,
} from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import { ApiEndpoints } from "../../../constants/api";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import type { TodaysOrdersItemDetailsModel } from "../../../models/VenderModel/TodaysOrderModel";
import type { FoodTypeFilter } from "../../slices/VendorSlice/VendorTodaysOrderSlice";
import {
  getTodaysOrdersSuccess,
  getTodaysOrdersError,
} from "../../slices/VendorSlice/VendorTodaysOrderSlice";

function* getTodaysOrdersSaga(action: {
  payload: { foodType: FoodTypeFilter; searchKey: string };
}) {
  try {
    const apiResult: AxiosResponse<TodaysOrdersItemDetailsModel> | AxiosError =
      yield call(Api_Get_Call, ApiEndpoints.GetTodaysOrder, {
        FoodType: action.payload.foodType,
        SearchKey: action.payload.searchKey,
      });

    if (isAxiosResponse(apiResult)) {
      yield put(getTodaysOrdersSuccess(apiResult.data));
    } else if (isAxiosError(apiResult)) {
      yield put(
        getTodaysOrdersError(apiResult.message ?? "Failed to load orders")
      );
    }
  } catch (error) {
    console.error("Error in getTodaysOrdersSaga:", error);
    yield put(getTodaysOrdersError("Unexpected error loading orders"));
  }
}

function* refreshTodaysFoodOrderCacheSaga() {
  try {
    // Call the API to refresh the cache (endpoint can be the same or a specific refresh endpoint)
    yield call(Api_Get_Call, ApiEndpoints.RefreshTodaysOrder, {});
  } catch (error) {
    console.error("Error in refreshTodaysFoodOrderCacheSaga:", error);
  }
}

export function* vendorTodaysOrderSagaWatcher() {
  yield takeLatest(
    VendorTodaysOrder_getOrders_SagaActionKeys as never,
    getTodaysOrdersSaga
  );
}

export function* refreshTodaysFoodOrderCacheSagaWatcher() {
  yield takeLatest(
    VendorTodaysOrder_refreshCache_SagaActionKeys as never,
    refreshTodaysFoodOrderCacheSaga
  );
}
