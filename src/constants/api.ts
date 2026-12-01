export const ApiEndpoints = {
  getDatesOfWeek: "/GetDatesOfWeek",
  getItemDetailsEndPoint: "/ItemList",
  GetDashboardData: "/ItemList/GetDashboardData",

  addItemToCart: "/CartManage/AddToCart",
  removeItemFromCart: "/CartManage/RemoveFromCart",
  getCartDetails: "/CartManage/GetCartDetails",
  getCartDetailShort: "/CartManage/GetCartDetailsShort",
  getCartItemDetail: "/CartManage/GetCartDetails",
  RemoveFromCartById: "/CartManage/RemoveFromCartById",
  IncreaseQuantityCartByCartId: "/CartManage/IncreaseQuantityCartByCartId",
  DecreesFromCartByCartId: "/CartManage/DecreesFromCartByCartId",
  CartPlaceOrder: "/CartManage/PlaceOrder",

  GetAllOrders: "/OrderManages/GetAllOrders",
  CancelOrder: "/OrderManages/CancelOrder",
  GetOrderHistory: "/OrderManages/GetOrderHistory",
  AddReview: "/OrderManages/addReview",

  Login: "/Auth/login",
  LoginFromPortal: "/Auth/PortalLogin",

  VendorDashboardDetails: "/VendorOrderDetails/GetDashboardOrderDetails",
  GetTodaysOrder: "/VendorOrderDetails/GetTodaysOrder",
  RefreshTodaysOrder: "/VendorOrderDetails/RefreshTodaysOrder",
  CompleteFoodOrder: "/VendorOrderDetails/CompleteFoodOrder",
  GetOrderReport: "/VendorOrderDetails/GetOrderReport",
  OrderReportDetailsByDate: "/VendorOrderDetails/OrderReportDetailsByDate",
  ExportToExcel: "/VendorOrderDetails/ExportToExcel",
  FoodMenuList: "/VendorOrderDetails/FoodMenuList",
};

export const API_Base_URL = "https://localhost:5501/api";
export const Image_Base_URL = "https://localhost:5501/FoodImage/";
