import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { ThemeProvider } from "./context/ThemeContext";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import BreakfastPage from "./pages/BreakfastPage";
import { Provider } from "react-redux";
import { employeeStore } from "./store/stores/employeeStore";
import { canteenStore } from "./store/stores/canteenStore";
import {
  userProfileStore,
  UserProfileContext,
} from "./store/stores/userProfileStore";
import LunchPage from "./pages/LunchPage";
import SnacksPage from "./pages/SnacksPage";
import DinnerPage from "./pages/DinnerPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { PageRoutesURL } from "./constants/page-routes";
import CanteenDashboard from "./pages/CanteenEmployeePage/Dashboard";
import EmployeeLayout from "./pages/Layouts/EmployeeLayout";
import CanteenLayout from "./pages/Layouts/CanteenLayout";
import LoginLoaderPage from "./pages/LoginLoaderPage";
import LoginFromPortal from "./pages/LoginFromPortal";
import VendorTodayOrders from "./pages/CanteenEmployeePage/VendorTodayOrders";
//import VendorReports from "./pages/CanteenEmployeePage/VendorReports";
import VendorFoodMenu from "./pages/CanteenEmployeePage/VendorFoodMenu";
import VendorFeedback from "./pages/CanteenEmployeePage/VendorFeedback";
import VendorSubsidiaryReport from "./pages/CanteenEmployeePage/VenerReportSub";
import OrderHistoryPage from "./pages/OrderHistoryPage";
import DashboardPage from "./pages/DashboardPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* ── Public routes (no layout) ── */}
      <Route path={PageRoutesURL.LOGIN} component={LoginPage} />
      <Route path="/" component={LoginPage} />
      <Route path={PageRoutesURL.LOGIN_LOADER} component={LoginLoaderPage} />
      <Route path={PageRoutesURL.PORTAL_LOGIN} component={LoginFromPortal} />

      {/* ── Canteen routes /cu/* → CanteenLayout + canteenStore ── */}
      <Route path="/cu/:rest*">
        <Provider store={canteenStore}>
          <CanteenLayout>
            <Switch>
              <Route path={PageRoutesURL.CanteenDashboard}>
                <ProtectedRoute path={PageRoutesURL.CanteenDashboard}>
                  <CanteenDashboard />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.CanteenTodaysOrder}>
                <ProtectedRoute path={PageRoutesURL.CanteenTodaysOrder}>
                  <VendorTodayOrders />
                </ProtectedRoute>
              </Route>
              {/* <Route path={PageRoutesURL.CanteenOrderReport}>
                <ProtectedRoute path={PageRoutesURL.CanteenOrderReport}>
                  <VendorReports />
                </ProtectedRoute>
              </Route> */}
              <Route path={PageRoutesURL.CanteenOrderReportSubsidary}>
                <ProtectedRoute
                  path={PageRoutesURL.CanteenOrderReportSubsidary}
                >
                  <VendorSubsidiaryReport />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.CanteenFoodMenu}>
                <ProtectedRoute path={PageRoutesURL.CanteenFoodMenu}>
                  <VendorFoodMenu />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.CanteenFeedback}>
                <ProtectedRoute path={PageRoutesURL.CanteenFeedback}>
                  <VendorFeedback />
                </ProtectedRoute>
              </Route>
            </Switch>
          </CanteenLayout>
        </Provider>
      </Route>

      {/* ── Employee routes /ep/* → EmployeeLayout ── */}
      <Route path="/ep/:rest*">
        <Provider store={employeeStore}>
          <EmployeeLayout>
            <Switch>
              <Route path={PageRoutesURL.DASHBOARD}>
                <ProtectedRoute path={PageRoutesURL.DASHBOARD}>
                  <DashboardPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.BREAKFAST}>
                <ProtectedRoute path={PageRoutesURL.BREAKFAST}>
                  <BreakfastPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.LUNCH}>
                <ProtectedRoute path={PageRoutesURL.LUNCH}>
                  <LunchPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.SNACKS}>
                <ProtectedRoute path={PageRoutesURL.SNACKS}>
                  <SnacksPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.DINNER}>
                <ProtectedRoute path={PageRoutesURL.DINNER}>
                  <DinnerPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.CART}>
                <ProtectedRoute path={PageRoutesURL.CART}>
                  <CartPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.ORDERS}>
                <ProtectedRoute path={PageRoutesURL.ORDERS}>
                  <OrdersPage />
                </ProtectedRoute>
              </Route>
              <Route path={PageRoutesURL.ORDERSHistory}>
                <ProtectedRoute path={PageRoutesURL.ORDERSHistory}>
                  <OrderHistoryPage />
                </ProtectedRoute>
              </Route>
            </Switch>
          </EmployeeLayout>
        </Provider>
      </Route>

      {/* ── Global 404 ── */}
      <Route>
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Page not found
          </h2>
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <Provider
          store={userProfileStore}
          context={UserProfileContext as never}
        >
          <WouterRouter base="/web">
            <Router />
          </WouterRouter>
        </Provider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
