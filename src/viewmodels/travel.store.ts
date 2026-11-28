"use client"

import { useStore } from "@nanostores/react"
import { map } from "nanostores"

/** Reactive state shape for site-wide navigation drawer and login dialog. */
export interface INavigationState {
    readonly mobileMenuOpen: boolean
    readonly loginDialogOpen: boolean
    readonly loginSubmitted: boolean
    readonly activeKey: string
}

/** Reactive state shape for Hero interactive controls. */
export interface IHeroState {
    readonly locationCardVisible: boolean
    readonly howItWorksOpen: boolean
}

/** Nano Store holding navigation drawer, active link, and login dialog state. */
export const $navigationStore = map<INavigationState>({
    mobileMenuOpen: false,
    loginDialogOpen: false,
    loginSubmitted: false,
    activeKey: "home",
})

/** Nano Store holding Hero location overlay and walkthrough dialog state. */
export const $heroStore = map<IHeroState>({
    locationCardVisible: true,
    howItWorksOpen: false,
})

/** Sets mobile navigation drawer visibility. */
export function setMobileMenuOpen(open: boolean): void {
    $navigationStore.setKey("mobileMenuOpen", open)
}

/** Sets member login dialog visibility and resets transient submit feedback when closed. */
export function setLoginDialogOpen(open: boolean): void {
    $navigationStore.setKey("loginDialogOpen", open)
    if (!open) {
        $navigationStore.setKey("loginSubmitted", false)
    }
}

/** Marks a navigation link active and closes the mobile drawer. */
export function selectNavLink(key: string): void {
    $navigationStore.setKey("activeKey", key)
    $navigationStore.setKey("mobileMenuOpen", false)
}

/** Transitions smoothly from the mobile drawer into the login dialog. */
export function openLoginFromDrawer(): void {
    $navigationStore.setKey("mobileMenuOpen", false)
    $navigationStore.setKey("loginDialogOpen", true)
}

/** Handles demo login submission feedback and auto-closes the login dialog. */
export function submitLogin(): void {
    $navigationStore.setKey("loginSubmitted", true)
    setTimeout(() => {
        $navigationStore.setKey("loginSubmitted", false)
        $navigationStore.setKey("loginDialogOpen", false)
    }, 900)
}

/** Hides the Hero floating location telemetry card. */
export function dismissLocationCard(): void {
    $heroStore.setKey("locationCardVisible", false)
}

/** Restores the Hero floating location telemetry card. */
export function restoreLocationCard(): void {
    $heroStore.setKey("locationCardVisible", true)
}

/** Sets the "How Healing Travel Works" walkthrough dialog visibility. */
export function setHowItWorksOpen(open: boolean): void {
    $heroStore.setKey("howItWorksOpen", open)
}

/**
 * React hook subscribing to `$navigationStore` with bound ViewModel commands.
 */
export function useNavigationStore() {
    const state = useStore($navigationStore)

    return {
        ...state,
        setMobileMenuOpen,
        setLoginDialogOpen,
        selectLink: selectNavLink,
        openLoginFromDrawer,
        submitLogin,
    }
}

/**
 * React hook subscribing to `$heroStore` with bound ViewModel commands.
 */
export function useHeroStore() {
    const state = useStore($heroStore)

    return {
        ...state,
        dismissLocationCard,
        restoreLocationCard,
        setHowItWorksOpen,
    }
}
