"use client"

import { useCallback, useState } from "react"

/**
 * Client-side ViewModel hook for interactive navigation drawer & auth dialog state.
 *
 * Keeps stateful UI transitions decoupled from presentational JSX components (SRP).
 */
export function useNavigationControls() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [loginDialogOpen, setLoginDialogOpen] = useState(false)
    const [activeKey, setActiveKey] = useState<string>("home")

    const selectLink = useCallback((key: string) => {
        setActiveKey(key)
        setMobileMenuOpen(false)
    }, [])

    const openLoginFromDrawer = useCallback(() => {
        setMobileMenuOpen(false)
        setLoginDialogOpen(true)
    }, [])

    return {
        mobileMenuOpen,
        setMobileMenuOpen,
        loginDialogOpen,
        setLoginDialogOpen,
        activeKey,
        selectLink,
        openLoginFromDrawer,
    }
}

/**
 * Client-side ViewModel hook for the Hero interactive location card & guide dialog.
 */
export function useHeroControls() {
    const [locationCardVisible, setLocationCardVisible] = useState(true)
    const [howItWorksOpen, setHowItWorksOpen] = useState(false)

    const dismissLocationCard = useCallback(() => {
        setLocationCardVisible(false)
    }, [])

    const restoreLocationCard = useCallback(() => {
        setLocationCardVisible(true)
    }, [])

    return {
        locationCardVisible,
        dismissLocationCard,
        restoreLocationCard,
        howItWorksOpen,
        setHowItWorksOpen,
    }
}
