export interface CartDetailShortReqResModel {
  data: CartDetailShort | null;
  isLoading: boolean | null;
}

export interface CartDetailShort {
  totalCartCount: number;
  foodNames: string[];
}

export interface CartFoodOrdersItem {
  id: number;
  foodId: number;
  foodName: string;
  foodImageURL: string;
  quantity: number;
  employeePrice: number;
  totalPrice: number;
  outDateStatus: number;
  orderDate: string;
}

export interface OutOfStockOrdersItem {
  id: number;
  foodId: number;
  foodName: string;
  foodImageURL: string;
  quantity: number;
  employeePrice: number;
  totalPrice: number;
  outDateStatus: number;
  orderDate: string;
}

// export interface Food {
//   id: number;
//   name: string;
//   description: null;
//   price: number;
//   employeePrice: number;
//   subsidyPrice: number;
//   foodTypeId: number;
//   foodType: null;
//   isAvailable: boolean;
//   imageUrl: string;
//   rating: number;
//   userRateGiven: number;
//   isVegFood: boolean;
//   foodAvailabilityDays: unknown[];
//   foodOrders: unknown[];
//   employeeCarts: unknown[];
// }

export interface CartItemInOrdersItem {
  itemName: string;
  orderDate: string;
  orderId: number;
  quantity: number;
  //food: Food;
  foodOrders: null;
}

export interface CartItemListModel {
  breakFastFoodOrders: CartFoodOrdersItem[];
  lunchFoodOrders: CartFoodOrdersItem[];
  snacksFoodOrders: CartFoodOrdersItem[];
  dinnerFoodOrders: CartFoodOrdersItem[];
  outOfStockOrders: OutOfStockOrdersItem[];
  cartItemInOrders: CartItemInOrdersItem[];
  maxCartItemInOrders: CartItemInOrdersItem[];
  userId: number;
  userName: string;
  userEmpId: string;
  userEmail: string;
  cartItemCount: number;
}

export interface CartItemListReqResModel {
  data: CartItemListModel | null;
  isLoading: boolean;
  isPlaceOrderLoading: boolean;
  isPlaceOrderSuccess: boolean;
  placeOrderError: string | null;
}
