import { all, fork } from "redux-saga/effects";
import {
  loginSagaWatcher,
  loginFromPortalSagaWatcher,
} from "./EmployeeSagas/UserProfileSaga";

// Root saga for the Canteen Employee store.
// Add canteen-specific saga watchers here as canteen features grow.
export function* RootStateUserProfile() {
  yield all([fork(loginSagaWatcher), fork(loginFromPortalSagaWatcher)]);
}
