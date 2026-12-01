import { getDatesOfWeekSagaWatcher } from "./EmployeeSagas/DateOfWeekSaga";
import { all, fork } from "redux-saga/effects";
import {
  addItemToCartSagaWatcher,
  getItemDetailsSagaWatcher,
  removeItemToCartSagaWatcher,
} from "./EmployeeSagas/ItemDetailListSaga";
import { getCartDetailShortSagaWatcher } from "./EmployeeSagas/CartDetailsShortSaga";
import {
  decreaseCartItemDetailsSagaWatcher,
  deleteCartItemDetailsSagaWatcher,
  getCartItemDetailsSagaWatcher,
  increaseCartItemDetailsSagaWatcher,
  placeOrderDetailsSagaWatcher,
} from "./EmployeeSagas/CartItemListDetailSaga";
import {
  getAllOrdersSagaWatcher,
  cancelOrderSagaWatcher,
} from "./EmployeeSagas/OrdersSaga";

export function* RootSagaEmployeeDetails() {
  yield all([
    fork(getDatesOfWeekSagaWatcher),
    fork(getItemDetailsSagaWatcher),
    fork(addItemToCartSagaWatcher),
    fork(removeItemToCartSagaWatcher),
    fork(getCartDetailShortSagaWatcher),
    fork(getCartItemDetailsSagaWatcher),
    fork(deleteCartItemDetailsSagaWatcher),
    fork(increaseCartItemDetailsSagaWatcher),
    fork(decreaseCartItemDetailsSagaWatcher),
    fork(placeOrderDetailsSagaWatcher),
    fork(getAllOrdersSagaWatcher),
    fork(cancelOrderSagaWatcher),
  ]);
}
