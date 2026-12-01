import { combineReducers, configureStore } from "@reduxjs/toolkit";
import Employee_dataSlice from "../slices/employeeSlice/ItemListDetailSlice";
import DatesOfWeek from "../slices/employeeSlice/DatesOfWeekSlice";
import createSagaMiddleware from "redux-saga";
import { RootSagaEmployeeDetails } from "../sagas/RootSagaEmployeeDetails";
import cartDetailShortSlice from "../slices/employeeSlice/CartDetailShortSlice";
import cartDetailSlice from "../slices/employeeSlice/CartDetailSlice";
import ordersSlice from "../slices/employeeSlice/OrdersSlice";

const reducerList = combineReducers({
  employeeItemListSlice: Employee_dataSlice,
  datesOfWeek: DatesOfWeek,
  cartDetailShort: cartDetailShortSlice,
  cartDetail: cartDetailSlice,
  allOrders: ordersSlice,
});

const sagaMiddleware = createSagaMiddleware();

export const employeeStore = configureStore({
  reducer: reducerList,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(RootSagaEmployeeDetails);

// Get the type of our store variable
export type EmployeeStore = typeof employeeStore;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootStateEmployeeDetails = ReturnType<EmployeeStore["getState"]>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatchEmployeeDetails = EmployeeStore["dispatch"];
