export interface TodaysFoodOrdersItemModel {
  foodId: number;
  foodOrderId: string;
  foodName: string;
  foodType: number;
  quantity: number;
  totalPrice: number;
  orderDate: string;
  orderDateS: null;
  employeeId: number;
  employeeName: string;
  isCompleted: boolean;
  employeeCode: string;
}

export interface TodaysOrdersItemDetailsModel {
  screenTitle: string;
  foodOrders: TodaysFoodOrdersItemModel[];
  foodType: number;
  searchValue: string;
  userId: number;
  userName: string;
  userEmpId: string;
  userEmail: string;
  cartItemCount: number;
}
