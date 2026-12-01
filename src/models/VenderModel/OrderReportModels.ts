export interface CanteenOrdersReportModel {
  reportForMonthName: null;
  fromDatePicker: string;
  toDatePicker: string;
  orderStatusOptions: string;
  canteenOrdersReportTableViewDataModels: CanteenOrdersReportTableViewDataModelsItem[];
  userId: number;
  userName: string;
  userEmpId: string;
  userEmail: string;
  cartItemCount: number;
}

export interface CanteenOrdersReportTableViewDataModelsItem {
  orderDate: string;
  totalOrderCount: number;
  totalEmployeeCount: number;
  totalQuantity: number;
  totalPrice: number;
  totalEmployeePrice: number;
  totalSubsidyPrice: number;
}

export interface FoodOrdersDetailsItem {
  employeeName: string;
  foodName: string;
  foodTypeid: number;
  foodTypeName: string;
  quantity: number;
  totalPrice: number;
  employeePrice: number;
  subsidiaryPrice: number;
}

export interface FoodOrdersDetailsItemDialogModel {
  foodOrders: null;
  reportDate: string;
  foodOrdersDetails: FoodOrdersDetailsItem[];
  userId: number;
  userName: string;
  userEmpId: string;
  userEmail: string;
  cartItemCount: number;
}

export interface FoodsItem {
  foodID: number;
  foodName: string;
  price: number;
  imageUrl: string;
}

export interface WeeklyFoodListsItem {
  dayOfWeek: string;
  breakfastFoods: FoodsItem[];
  lunchFoods: FoodsItem[];
  snacksFoods: FoodsItem[];
  dinnerFoods: FoodsItem[];
  quickFoods: FoodsItem[];
}

export interface WeeklyFoodListsItemDialogModel {
  weekly1_FoodLists: WeeklyFoodListsItem[];
  week1StartDate: string;
  week1EndDate: string;
  weekly2_FoodLists: WeeklyFoodListsItem[];
  week2StartDate: string;
  week2EndDate: string;
  weekly3_FoodLists: WeeklyFoodListsItem[];
  week3StartDate: string;
  week3EndDate: string;
  weekly4_FoodLists: WeeklyFoodListsItem[];
  week4StartDate: string;
  week4EndDate: string;
  weekly5_FoodLists: WeeklyFoodListsItem[];
  week5StartDate: string;
  week5EndDate: string;
}
