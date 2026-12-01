// employeeTypeId values:
// 1 = Admin
// 2 = Employee
// 3 = CanteenEmployee
// 4 = Committee_Members
// Add more as needed

export const EmployeeTypeIds = {
  Admin: 1,
  Employee: 3,
  CanteenEmployee: 2,
  Committee_Members: 4,
};

export const PageRoutesURL = {
  LOGIN: "/login",
  DASHBOARD: "/ep/dashboard",
  BREAKFAST: "/ep/breakfast",
  LUNCH: "/ep/lunch",
  SNACKS: "/ep/snacks",
  DINNER: "/ep/dinner",
  CART: "/ep/cart",
  ORDERS: "/ep/orders",
  ORDERSHistory: "/ep/orders-history",
  Suggetions: "/ep/suggestions",
  CanteenDashboard: "/cu/canteen-dashboard",
  CanteenTodaysOrder: "/cu/canteen-todays-order",
  CanteenOrderReport: "/cu/canteen-order-report",
  CanteenOrderReportSubsidary: "/cu/canteen-order-report-subsidary",
  CanteenFoodMenu: "/cu/canteen-food-menu",
  CanteenFeedback: "/cu/canteen-feedback",
  LOGIN_LOADER: "/login-loader",
  PORTAL_LOGIN: "/Login/PortalLogin",
  EconnectHomePage: "https://econnect.esspl.com/home",
};

// Routes that require authentication, mapped to allowed employeeTypeIds.
// Empty array = any authenticated user can access.
export const RouteRoles: Record<string, number[]> = {
  [PageRoutesURL.DASHBOARD]: [3],
  [PageRoutesURL.BREAKFAST]: [3],
  [PageRoutesURL.LUNCH]: [3],
  [PageRoutesURL.SNACKS]: [3],
  [PageRoutesURL.DINNER]: [3],
  [PageRoutesURL.CART]: [3],
  [PageRoutesURL.ORDERS]: [3],

  [PageRoutesURL.ORDERSHistory]: [3],
  [PageRoutesURL.Suggetions]: [3],
  [PageRoutesURL.CanteenDashboard]: [2],
  [PageRoutesURL.CanteenTodaysOrder]: [2],
  [PageRoutesURL.CanteenOrderReport]: [2],
  [PageRoutesURL.CanteenOrderReportSubsidary]: [2],
  [PageRoutesURL.CanteenFoodMenu]: [2],
};
