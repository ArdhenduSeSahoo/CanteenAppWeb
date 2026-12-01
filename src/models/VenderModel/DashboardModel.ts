export interface VendorDashboardModel {
  todaysTotalCount: number;
  todaysCompletedCount: number;
  todaysUnCompletedCount: number;
  tomorrowCount: number;
  allCount: number;
  panelTitle: string;
  breakFastFoodOrders: FoodOrdersItem[];
  lunchFoodOrders: FoodOrdersItem[];
  snaksFoodOrders: FoodOrdersItem[];
  dinnerFoodOrders: FoodOrdersItem[];
}

export interface FoodOrdersItem {
  id: number;
  name: string;
  foodTypeId: number;
  orderDate: string;
  price: number;
  foodQuantity: number;
  totalCompleted: number;
  totalUnCompleted: number;
  employId: number;
  employName: string | null;
}
