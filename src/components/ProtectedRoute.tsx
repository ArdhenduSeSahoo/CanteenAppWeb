import { useLocation } from "wouter";
import {
  useAppDispatchUserProfile,
  useAppSelectorUserProfile,
} from "../store/hooks/UserProfileHooks";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
import { RouteRoles, PageRoutesURL } from "../constants/page-routes";
import { logout } from "../store/slices/employeeSlice/UserProfileSlice";
import { isTokenExpired, getRoleFromToken } from "../lib/jwtUtils";
import { AuthTokenCookieName, getCookie } from "../lib/CookiesHealper";
import { useEffect } from "react";

interface ProtectedRouteProps {
  path: string;
  children: React.ReactNode;
}

export default function ProtectedRoute({
  path,
  children,
}: ProtectedRouteProps) {
  const dispatch = useAppDispatchUserProfile();
  const { isAuthenticated, token, profile } =
    useAppSelectorUserProfile(selectUserProfile);
  const [LocationURL, setLocation] = useLocation();

  const isFromEmployeePage = LocationURL.includes("/ep/");
  useEffect(() => {
    const cookietoken = getCookie(AuthTokenCookieName);
    if (!cookietoken) {
      dispatch(logout());
      if (isFromEmployeePage) {
        //window.location.replace(PageRoutesURL.EconnectHomePage);
        setLocation(PageRoutesURL.LOGIN);
      } else {
        setLocation(PageRoutesURL.LOGIN);
      }
    }
  });

  // Check token expiry on every render (catches direct URL navigation)
  if (token && isTokenExpired(token)) {
    dispatch(logout());
    if (isFromEmployeePage) {
      //window.location.replace(PageRoutesURL.EconnectHomePage);
      setLocation(PageRoutesURL.LOGIN);
    } else {
      setLocation(PageRoutesURL.LOGIN);
    }
  }
  // Not logged in → redirect to login
  if (!isAuthenticated || !token || !profile) {
    if (isFromEmployeePage) {
      //window.location.replace(PageRoutesURL.EconnectHomePage);
      setLocation(PageRoutesURL.LOGIN);
    } else {
      setLocation(PageRoutesURL.LOGIN);
    }
  }

  // Check role-based access using the JWT claim directly
  const allowedRoles = RouteRoles[path];
  if (allowedRoles && allowedRoles.length > 0 && token) {
    const role = getRoleFromToken(token);
    if (role === null || !allowedRoles.includes(role)) {
      return (
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-5xl mb-4">🚫</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Access Denied
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            You don't have permission to view this page.
          </p>
        </div>
      );
    }
  }

  return <>{children}</>;
}
