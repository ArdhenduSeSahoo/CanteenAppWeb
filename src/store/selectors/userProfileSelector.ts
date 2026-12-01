import type { RootStateUserProfile } from "../stores/userProfileStore";

export const selectUserProfile = (state: RootStateUserProfile) =>
  state.userProfile;
