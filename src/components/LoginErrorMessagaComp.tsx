import { motion } from "framer-motion";
import { useAppSelectorUserProfile } from "../store/hooks/UserProfileHooks";
import { selectUserProfile } from "../store/selectors/userProfileSelector";
//import { useLocation } from "wouter";

export default function LoginErrorMessagaComp() {
  const {
    isLoading,
    error: authError,
    token,
    isAuthenticated,
  } = useAppSelectorUserProfile(selectUserProfile);
  //const [, setLocation] = useLocation();
  function checkauth() {
    console.log("callin checkauth");
    //setLocation(PageRoutesURL.LOGIN_LOADER);
    if (!isLoading && !authError && token && isAuthenticated) {
      //setLocation(PageRoutesURL.LOGIN_LOADER);
      //console.log("Login successfully, navigating to loader...");
    }
  }
  //console.log("callin checkauth");
  // setTimeout(() => {
  //   //dispatch(logout());
  //   //checkauth();
  // }, 100);
  return (
    <div>
      {/* Error */}
      {authError && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-500 font-medium text-center"
        >
          {authError}
        </motion.p>
      )}
    </div>
  );
}
