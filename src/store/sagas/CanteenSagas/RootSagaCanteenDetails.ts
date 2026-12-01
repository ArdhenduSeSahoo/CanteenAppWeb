import { all, fork } from "redux-saga/effects";
import { loginSagaWatcher } from "../EmployeeSagas/UserProfileSaga";
import { vendorDashboardSagaWatcher } from "./VendorDashboardSaga";
import {
  refreshTodaysFoodOrderCacheSagaWatcher,
  vendorTodaysOrderSagaWatcher,
} from "./VendorTodaysOrderSaga";

export function* RootSagaCanteenDetails() {
  yield all([
    fork(loginSagaWatcher),
    fork(vendorDashboardSagaWatcher),
    fork(vendorTodaysOrderSagaWatcher),
    fork(refreshTodaysFoodOrderCacheSagaWatcher),
  ]);
}
