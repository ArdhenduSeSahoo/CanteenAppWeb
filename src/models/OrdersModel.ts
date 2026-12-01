export interface OrderFoodItem {
  id: number;
  employeeId: string | null;
  employee: unknown | null;
  orderDate: string;
  orderDateCustom: string;
  orderUpdateDate: string;
  foodId: number;
  food: unknown | null;
  foodName: string;
  quantity: number;
  totalPrice: number;
  totalEmployeePrice: number;
  totalSubsidyPrice: number;
  rating: number | null;
  review: string;
  actionTaken: string;
  orderID: string;
  isCompleted: boolean;
  completedAt: string | null;
  isCanceled: boolean;
  canceledAt: string | null;
  qrCodeText: string;
}

export interface AllOrdersModel {
  breakFastFoodOrders: OrderFoodItem[];
  lunchFoodOrders: OrderFoodItem[];
  snacksFoodOrders: OrderFoodItem[];
  dinnerFoodOrders: OrderFoodItem[];
  showAllOrder: boolean;
  userId: number;
  userName: string;
  userEmpId: string;
  userEmail: string;
  cartItemCount: number;
}

export interface AllOrdersReqResModel {
  data: AllOrdersModel | null;
  isLoading: boolean;
  error: string | null;
  isCancelLoading: boolean;
  cancelError: string | null;
}

export interface AllFoodOrdersHistoryItem {
  id: number;
  employeeId: null;
  employee: null;
  orderDate: string;
  orderDateCustom: string;
  orderUpdateDate: string;
  foodId: number;
  food: null;
  foodName: string;
  quantity: number;
  totalPrice: number;
  totalEmployeePrice: number;
  totalSubsidyPrice: number;
  rating: null;
  review: string;
  actionTaken: string;
  orderID: string;
  isCompleted: boolean;
  completedAt: null;
  isCanceled: boolean;
  canceledAt: null;
  imageName: string;
  foodType: number;
  qrCodeText: string;
}

export interface OrderHistorysModel {
  allFoodOrders: AllFoodOrdersHistoryItem[];
  // breakFastFoodOrders: unknown[];
  // lunchFoodOrders: unknown[];
  // snaksFoodOrders: unknown[];
  // dinnerFoodOrders: unknown[];
}
