import type { TypedUseSelectorHook } from "react-redux";
import {
  createDispatchHook,
  createSelectorHook,
  createStoreHook,
} from "react-redux";
import type {
  AppDispatchUserProfile,
  UserProfileStore,
  RootStateUserProfile,
} from "../stores/userProfileStore";
import { UserProfileContext } from "../stores/userProfileStore";

export const useAppDispatchUserProfile: () => AppDispatchUserProfile =
  createDispatchHook(UserProfileContext as never);
export const useAppSelectorUserProfile: TypedUseSelectorHook<RootStateUserProfile> =
  createSelectorHook(UserProfileContext as never);
export const useAppStoreUserProfile: () => UserProfileStore = createStoreHook(
  UserProfileContext as never
);
