"use client"

import { useState, type FormEvent } from "react"
import { MenuIcon, UserIcon } from "lucide-react"

import { cn } from "@lib/utils"
import type { INavigationModel } from "@models/travel.model"
import { useNavigationControls } from "@viewmodels/interactive.hooks"
import { ActionButton } from "@views/components/ActionButton"
import { BrandLogo } from "@views/components/BrandLogo"
import { Button } from "@views/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogPanel,
    DialogPopup,
    DialogTitle,
} from "@views/components/ui/dialog"
import { Input } from "@views/components/ui/input"
import { Label } from "@views/components/ui/label"
import { Separator } from "@views/components/ui/separator"
import {
    Sheet,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetPanel,
    SheetPopup,
    SheetTitle,
    SheetTrigger,
} from "@views/components/ui/sheet"

/** Props for the site-wide navigation bar section. */
export interface NavbarSectionProps {
    readonly model: INavigationModel
}

/**
 * Responsive site navigation bar built with semantic `<header>` / `<nav>` landmarks,
 * a coss ui `Sheet` mobile drawer, and an inline member login `Dialog`.
 *
 * @param props - Narrow `INavigationModel` prop slice (ISP).
 */
export function NavbarSection({ model }: NavbarSectionProps) {
    const {
        mobileMenuOpen,
        setMobileMenuOpen,
        loginDialogOpen,
        setLoginDialogOpen,
        activeKey,
        selectLink,
        openLoginFromDrawer,
    } = useNavigationControls()
    const [submitted, setSubmitted] = useState(false)

    const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setSubmitted(true)
        setTimeout(() => {
            setSubmitted(false)
            setLoginDialogOpen(false)
        }, 900)
    }

    return (
        <header className="relative z-30">
            <nav aria-label="Primary" className="flex-between max-container padding-container py-5">
                <BrandLogo logoSrc={model.brandLogoSrc} brandName={model.brandName} />

                <ul className="hidden h-full items-center gap-10 lg:flex xl:gap-12">
                    {model.links.map((link) => {
                        const isActive = activeKey === link.key
                        return (
                            <li key={link.key}>
                                <a
                                    href={link.href}
                                    aria-current={isActive ? "page" : undefined}
                                    onClick={() => selectLink(link.key)}
                                    className={cn(
                                        "regular-16 flex-center relative pb-1.5 text-gray-50 transition-colors hover:text-gray-90 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-50",
                                        isActive &&
                                            "font-bold text-gray-90 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-green-50",
                                    )}>
                                    {link.label}
                                </a>
                            </li>
                        )
                    })}
                </ul>

                <div className="hidden lg:flex">
                    <ActionButton
                        title={model.loginLabel}
                        tone="dark"
                        iconNode={<UserIcon className="size-4" aria-hidden="true" />}
                        onClick={() => setLoginDialogOpen(true)}
                    />
                </div>

                {/* Mobile navigation drawer powered by coss ui Sheet */}
                <div className="lg:hidden">
                    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                        <SheetTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon-lg"
                                    aria-label="Open navigation menu"
                                    aria-expanded={mobileMenuOpen}
                                />
                            }>
                            <MenuIcon className="size-6 text-gray-90" aria-hidden="true" />
                        </SheetTrigger>

                        <SheetPopup side="right" className="h-svh">
                            <SheetHeader>
                                <SheetTitle>{model.brandName}</SheetTitle>
                                <SheetDescription>
                                    Explore camping trails, guides, and mobile app features.
                                </SheetDescription>
                            </SheetHeader>

                            <Separator />

                            <SheetPanel>
                                <ul className="flex flex-col gap-2">
                                    {model.links.map((link) => {
                                        const isActive = activeKey === link.key
                                        return (
                                            <li key={link.key}>
                                                <a
                                                    href={link.href}
                                                    aria-current={isActive ? "page" : undefined}
                                                    onClick={() => selectLink(link.key)}
                                                    className={cn(
                                                        "flex items-center justify-between rounded-xl px-4 py-3 text-base text-gray-50 transition-colors hover:bg-muted hover:text-gray-90",
                                                        isActive &&
                                                            "bg-green-50/10 font-bold text-gray-90 underline decoration-green-50 decoration-2 underline-offset-4",
                                                    )}>
                                                    <span>{link.label}</span>
                                                </a>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </SheetPanel>

                            <SheetFooter>
                                <ActionButton
                                    title={model.loginLabel}
                                    tone="dark"
                                    full
                                    iconNode={<UserIcon className="size-4" aria-hidden="true" />}
                                    onClick={openLoginFromDrawer}
                                />
                            </SheetFooter>
                        </SheetPopup>
                    </Sheet>
                </div>
            </nav>

            {/* Member sign-in dialog powered by coss ui Dialog */}
            <Dialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen}>
                <DialogPopup>
                    <DialogHeader>
                        <DialogTitle>Welcome back to {model.brandName}</DialogTitle>
                        <DialogDescription>
                            Sign in to sync your offline trail maps and upcoming camp schedules.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleLoginSubmit}>
                        <DialogPanel className="flex flex-col gap-4">
                            <div className="flex flex-col gap-1.5">
                                <Label htmlFor="healing-travel-email">Email</Label>
                                <Input
                                    id="healing-travel-email"
                                    type="email"
                                    placeholder="explorer@healingtravel.camp"
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <Label htmlFor="healing-travel-password">Password</Label>
                                <Input
                                    id="healing-travel-password"
                                    type="password"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />
                            </div>

                            {submitted && (
                                <p
                                    role="status"
                                    className="rounded-lg bg-green-50/10 px-3 py-2 text-sm font-medium text-green-50">
                                    Signed in! Redirecting to your camp dashboard...
                                </p>
                            )}
                        </DialogPanel>

                        <DialogFooter>
                            <DialogClose render={<Button variant="outline" type="button" />}>
                                Cancel
                            </DialogClose>
                            <Button
                                type="submit"
                                loading={submitted}
                                className="bg-green-90 text-white hover:bg-black">
                                Sign In
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogPopup>
            </Dialog>
        </header>
    )
}
