import { call, put, takeLatest } from "redux-saga/effects";
import { VendorDashboard_getDetails_SagaActionKeys } from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import { ApiEndpoints } from "../../../constants/api";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import type { VendorDashboardModel } from "../../../models/VenderModel/DashboardModel";
import type { OrderDateType } from "../../slices/VendorSlice/VendorDashboardSlice";
import {
  getDashboardDetailsSuccess,
  getDashboardDetailsError,
} from "../../slices/VendorSlice/VendorDashboardSlice";

function* getDashboardDetailsSaga(action: { payload: OrderDateType }) {
  try {
    const apiResult: AxiosResponse<VendorDashboardModel> | AxiosError =
      yield call(Api_Get_Call, ApiEndpoints.VendorDashboardDetails, {
        OrderDateType: action.payload,
      });

    if (isAxiosResponse(apiResult)) {
      yield put(getDashboardDetailsSuccess(apiResult.data));
    } else if (isAxiosError(apiResult)) {
      yield put(
        getDashboardDetailsError(
          apiResult.message ?? "Failed to load dashboard"
        )
      );
    }
  } catch (error) {
    console.error("Error in getDashboardDetailsSaga:", error);
    yield put(getDashboardDetailsError("Unexpected error loading dashboard"));
  }
}

export function* vendorDashboardSagaWatcher() {
  yield takeLatest(
    VendorDashboard_getDetails_SagaActionKeys as never,
    getDashboardDetailsSaga
  );
}
