import { call, put, takeLatest } from "redux-saga/effects";
import { DatesOfWeek_getDatesOfWeek_SagaActionKeys } from "../../../constants/SagaActionKeys";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import type { AxiosError, AxiosResponse } from "axios";
import type { DatesOfWeek } from "../../../models/DatesOfWeek";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import { getDatesOfWeekSuccessAction } from "../../slices/employeeSlice/DatesOfWeekSlice";
import { getItemDetails } from "../../slices/employeeSlice/ItemListDetailSlice";

function* getDatesOfWeekSaga(action: {
  payload: { userId: number | null; foodTypeId: number | null };
}) {
  try {
    const apiresult: AxiosResponse<DatesOfWeek> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.getDatesOfWeek,
      {
        FoodType: action.payload.foodTypeId,
      }
    );
    if (isAxiosResponse(apiresult)) {
      //yield delay(2000); // Simulate loading delay
      yield put(
        getDatesOfWeekSuccessAction({ data: apiresult.data, errors: null })
      );

      const firstDayofWeek = apiresult.data.daysOfWeek.find(
        (d) => d.isActiveDay
      );
      yield put(
        getItemDetails({
          userid: action.payload.userId,
          foodTypeId: action.payload.foodTypeId,
          userSelectedDayFull: firstDayofWeek?.dateFull,
        })
      );
    } else if (isAxiosError(apiresult)) {
      console.error("API call failed:", apiresult.message);
      yield put(
        getDatesOfWeekSuccessAction({ data: null, errors: apiresult.message })
      );
    }
  } catch (error) {
    console.log("Error in getDatesOfWeekSaga:", error);
  }
}

export function* getDatesOfWeekSagaWatcher() {
  yield takeLatest(
    DatesOfWeek_getDatesOfWeek_SagaActionKeys as never,
    getDatesOfWeekSaga
  );
}
