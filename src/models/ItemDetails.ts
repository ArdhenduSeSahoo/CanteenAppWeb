export interface ItemDetailsReqResModel {
  data?: ItemDetailsModel | null;
  isLoading?: boolean;
  errors?: string | null;
  // userId?: string | null;
  // foodTypeId?: number | null;
  // userSelectedDayFull?: string | null;
}

export interface ItemDetailsModel {
  totalCountForSelectedDay: number;
  foods: FoodsItemModel[];
  showAddBtn: boolean;
  cartItemCount: number;
}

export interface FoodsItemModel {
  id: number;
  name: string;
  description: null;
  price: number;
  employeePrice: number;
  subsidyPrice: number;
  foodTypeId: number;
  foodType: null;
  isAvailable: boolean;
  imageUrl: string;
  rating: number;
  userRateGiven: number;
  isVegFood: boolean;
  foodCountInCart: number;
  foodInCartID: number;
}

export interface AddToCartReqResModel {
  userID: number;
  foodID: number;
  food_quantity: number;
  total_quantity: number;
  total_quantity_cart: number;
  message: string;
  error: string;
}

export interface DashboardPageModel {
  breakfastFoods: string[];
  lunchFoods: string[];
  snacksFoods: string[];
  dinnerFoods: string[];
  myOrderBreakfastFoods: string[];
  myOrderLunchFoods: string[];
  myOrderSnacksFoods: string[];
  myOrderDinnerFoods: string[];
}
