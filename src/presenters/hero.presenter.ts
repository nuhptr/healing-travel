import { useStore } from "@nanostores/react";
import { map } from "nanostores";

/** Reactive UI state managed for the hero location card and How It Works dialog. */
export interface IHeroPresentationState {
  readonly locationCardVisible: boolean;
  readonly howItWorksOpen: boolean;
}

/** Action contract exposed by useHeroPresenter to passive hero section views. */
export interface IHeroPresenterActions {
  readonly dismissLocationCard: () => void;
  readonly restoreLocationCard: () => void;
  readonly setHowItWorksOpen: (isOpen: boolean) => void;
}

/** Shared Nano Store holding hero location card visibility and dialog open state. */
export const $heroStore = map<IHeroPresentationState>({
  locationCardVisible: true,
  howItWorksOpen: false,
});

/** Hides the floating hero location card when dismissed by the visitor. */
export function dismissLocationCard(): void {
  $heroStore.setKey("locationCardVisible", false);
}

/** Restores the floating hero location card after it has been dismissed. */
export function restoreLocationCard(): void {
  $heroStore.setKey("locationCardVisible", true);
}

/** Opens or closes the How It Works onboarding dialog in the hero section. */
export function setHowItWorksOpen(isOpen: boolean): void {
  $heroStore.setKey("howItWorksOpen", isOpen);
}

const HERO_PRESENTER_ACTIONS: IHeroPresenterActions = {
  dismissLocationCard,
  restoreLocationCard,
  setHowItWorksOpen,
};

/**
 * React hook subscribing passive hero islands to $heroStore state and actions.
 */
export function useHeroPresenter(): {
  readonly state: IHeroPresentationState;
  readonly actions: IHeroPresenterActions;
} {
  const state = useStore($heroStore);

  return { state, actions: HERO_PRESENTER_ACTIONS };
}
