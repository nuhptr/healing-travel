import { useStore } from "@nanostores/react";
import { map } from "nanostores";

/** Reactive UI state managed for the site navigation drawer and login dialog. */
export interface INavigationPresentationState {
  readonly mobileMenuOpen: boolean;
  readonly loginDialogOpen: boolean;
  readonly loginSubmitted: boolean;
  readonly activeKey: string;
}

/** Action contract exposed by useNavigationPresenter to passive navigation views. */
export interface INavigationPresenterActions {
  readonly setMobileMenuOpen: (isOpen: boolean) => void;
  readonly setLoginDialogOpen: (isOpen: boolean) => void;
  readonly selectNavigationLink: (linkKey: string) => void;
  readonly openLoginFromDrawer: () => void;
  readonly submitLogin: () => void;
}

/** Shared Nano Store holding navigation drawer, active link, and login dialog state. */
export const $navigationStore = map<INavigationPresentationState>({
  mobileMenuOpen: false,
  loginDialogOpen: false,
  loginSubmitted: false,
  activeKey: "home",
});

/** Opens or closes the responsive mobile navigation drawer. */
export function setMobileMenuOpen(isOpen: boolean): void {
  $navigationStore.setKey("mobileMenuOpen", isOpen);
}

/** Opens or closes the login dialog and resets submission feedback when dismissed. */
export function setLoginDialogOpen(isOpen: boolean): void {
  $navigationStore.setKey("loginDialogOpen", isOpen);

  if (!isOpen) {
    $navigationStore.setKey("loginSubmitted", false);
  }
}

/** Marks the selected navigation link as active and closes the mobile drawer. */
export function selectNavigationLink(linkKey: string): void {
  $navigationStore.set({
    ...$navigationStore.get(),
    activeKey: linkKey,
    mobileMenuOpen: false,
  });
}

/** Transitions directly from the mobile navigation drawer into a fresh login dialog. */
export function openLoginFromDrawer(): void {
  $navigationStore.set({
    ...$navigationStore.get(),
    mobileMenuOpen: false,
    loginDialogOpen: true,
    loginSubmitted: false,
  });
}

/** Marks the mock login form as submitted so the dialog displays confirmation feedback. */
export function submitLogin(): void {
  $navigationStore.setKey("loginSubmitted", true);
}

const NAVIGATION_PRESENTER_ACTIONS: INavigationPresenterActions = {
  setMobileMenuOpen,
  setLoginDialogOpen,
  selectNavigationLink,
  openLoginFromDrawer,
  submitLogin,
};

/**
 * React hook subscribing passive navigation islands to $navigationStore state and actions.
 */
export function useNavigationPresenter(): {
  readonly state: INavigationPresentationState;
  readonly actions: INavigationPresenterActions;
} {
  const state = useStore($navigationStore);

  return { state, actions: NAVIGATION_PRESENTER_ACTIONS };
}
