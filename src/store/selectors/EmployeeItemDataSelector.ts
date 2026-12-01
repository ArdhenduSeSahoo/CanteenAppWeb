import type { RootStateEmployeeDetails } from "../stores/employeeStore";

export const selectItemDetailList_employee = (
  state: RootStateEmployeeDetails
) => state.employeeItemListSlice;
export const selectDatesOfWeek_employee = (state: RootStateEmployeeDetails) =>
  state.datesOfWeek;
export const selectcartDetailShort_employee = (
  state: RootStateEmployeeDetails
) => state.cartDetailShort;
export const selectCartItemList_employee = (state: RootStateEmployeeDetails) =>
  state.cartDetail;
export const selectAllOrders_employee = (state: RootStateEmployeeDetails) =>
  state.allOrders;
