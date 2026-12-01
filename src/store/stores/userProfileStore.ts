import { configureStore, combineReducers } from "@reduxjs/toolkit";
import userProfileSlice from "../slices/employeeSlice/UserProfileSlice";
import createSagaMiddleware from "redux-saga";
import { RootStateUserProfile as RootSagaUserProfile } from "../sagas/RootSagaUserProfile";
import { createContext } from "react";
import type { ReactReduxContextValue } from "react-redux";

const sagaMiddleware = createSagaMiddleware();

const reducerList = combineReducers({
  userProfile: userProfileSlice,
});

export const userProfileStore = configureStore({
  reducer: reducerList,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(RootSagaUserProfile);

export type UserProfileStore = typeof userProfileStore;
export type RootStateUserProfile = ReturnType<UserProfileStore["getState"]>;
export type AppDispatchUserProfile = UserProfileStore["dispatch"];

// Custom context so hooks always target userProfileStore regardless of Provider nesting
export const UserProfileContext = createContext<ReactReduxContextValue | null>(
  null as unknown as ReactReduxContextValue
);
