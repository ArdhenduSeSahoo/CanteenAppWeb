import { call, delay, put, takeLatest } from "redux-saga/effects";
import {
  UserProfile_login_SagaActionKeys,
  UserProfile_loginFromPortal_SagaActionKeys,
} from "../../../constants/SagaActionKeys";
import type { AxiosError, AxiosResponse } from "axios";
import type { LoginResponse } from "../../../models/EmployeeProfile";
import { Api_Get_Call, Api_Post_Call } from "../../ApiCallUtility/AxiosApiCall";
import { ApiEndpoints } from "../../../constants/api";
import {
  isAxiosResponse,
  isAxiosError,
} from "../../../lib/TypeGuardtInterface";
import {
  loginSuccess,
  loginError,
} from "../../slices/employeeSlice/UserProfileSlice";
import { setCookie } from "../../../lib/CookiesHealper";

function* loginWorker(action: {
  payload: {
    username: string;
    password: string;
  };
}) {
  try {
    const apiresult: AxiosResponse<LoginResponse> | AxiosError = yield call(
      Api_Post_Call,
      ApiEndpoints.Login,
      {
        employeeID: action.payload.username,
        password: action.payload.password,
      }
    );
    if (isAxiosResponse(apiresult)) {
      const data: LoginResponse = apiresult.data;
      if (data.success) {
        // Persist token and profile to localStorage (expiry is decoded from JWT)
        //localStorage.setItem("auth_token", data.token);
        //localStorage.setItem("auth_profile", JSON.stringify(data.employee));
        setCookie("auth_token", data.token);
        setCookie("auth_profile", JSON.stringify(data.employee));
        yield put(loginSuccess(data));
      } else {
        yield put(loginError(data.message ?? "Login failed"));
      }
    } else if (isAxiosError(apiresult)) {
      yield put(loginError(apiresult.message ?? "Login failed"));
    }
  } catch (error) {
    //console.error("Error in loginWorker:", error);
    yield put(loginError("Unexpected error during login"));
  }
}

function* loginFromPortalWorker(action: {
  payload: {
    portal_token: string;
  };
}) {
  try {
    const apiresult: AxiosResponse<LoginResponse> | AxiosError = yield call(
      Api_Get_Call,
      ApiEndpoints.LoginFromPortal,
      {
        token: action.payload.portal_token,
      }
    );
    yield delay(500); // Optional: Add a small delay for better UX during loading states
    //console.log("API result from portal login:", apiresult);
    if (isAxiosResponse(apiresult)) {
      const data: LoginResponse = apiresult.data;
      if (data.success) {
        // Persist token and profile to localStorage (expiry is decoded from JWT)
        //localStorage.setItem("auth_token", data.token);
        //localStorage.setItem("auth_profile", JSON.stringify(data.employee));
        setCookie("auth_token", data.token, 1);
        setCookie("auth_profile", JSON.stringify(data.employee), 1);
        yield put(loginSuccess(data));
      } else {
        yield put(loginError(data.message ?? "Login failed"));
      }
    } else if (isAxiosError(apiresult)) {
      yield put(loginError(apiresult.message ?? "Login failed"));
    }
  } catch (error) {
    //console.error("Error in loginWorker:", error);
    yield put(loginError("Unexpected error during login"));
  }
}

export function* loginSagaWatcher() {
  yield takeLatest(UserProfile_login_SagaActionKeys as never, loginWorker);
}

export function* loginFromPortalSagaWatcher() {
  yield takeLatest(
    UserProfile_loginFromPortal_SagaActionKeys as never,
    loginFromPortalWorker
  );
}
