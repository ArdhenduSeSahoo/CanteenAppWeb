import { call, put, takeLatest } from "redux-saga/effects";
import {
  Orders_getAllOrders_SagaActionKeys,
  Orders_cancelOrder_SagaActionKeys,
} from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import type { AllOrdersModel } from "../../../models/OrdersModel";
import { Api_Get_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import {
  isAxiosError,
  isAxiosResponse,
} from "../../../lib/TypeGuardtInterface";
import {
  getAllOrders,
  getAllOrdersSuccess,
  getAllOrdersError,
  cancelOrderSuccess,
  cancelOrderError,
} from "../../slices/employeeSlice/OrdersSlice";

function* getAllOrdersWorker(action: {
  payload: {
    userID: number;
    showAllOrder: boolean;
  };
}) {
  try {
    const apiresult: AxiosResponse<AllOrdersModel> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.GetAllOrders,
      {
        userId: action.payload.userID,
        ShowAllOrder: action.payload.showAllOrder,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(getAllOrdersSuccess(apiresult.data));
    } else if (isAxiosError(apiresult)) {
      yield put(getAllOrdersError(apiresult.message));
    }
  } catch (error) {
    console.error("Error in getAllOrdersWorker:", error);
    yield put(getAllOrdersError("Unexpected error fetching orders"));
  }
}

export function* getAllOrdersSagaWatcher() {
  yield takeLatest(
    Orders_getAllOrders_SagaActionKeys as never,
    getAllOrdersWorker
  );
}

function* cancelOrderWorker(action: {
  payload: {
    userID: number;
    orderID: string;
  };
}) {
  try {
    const apiresult: AxiosResponse<unknown> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.CancelOrder,
      {
        userId: action.payload.userID,
        OrderId: action.payload.orderID,
      }
    );

    if (isAxiosResponse(apiresult)) {
      yield put(cancelOrderSuccess());
      yield put(
        getAllOrders({ userID: action.payload.userID, showAllOrder: true })
      );
    } else if (isAxiosError(apiresult)) {
      yield put(cancelOrderError(apiresult.message));
    }
  } catch (error) {
    console.error("Error in cancelOrderWorker:", error);
    yield put(cancelOrderError("Unexpected error canceling order"));
  }
}

export function* cancelOrderSagaWatcher() {
  yield takeLatest(
    Orders_cancelOrder_SagaActionKeys as never,
    cancelOrderWorker
  );
}
