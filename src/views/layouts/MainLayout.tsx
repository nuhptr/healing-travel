import type * as React from "react"

import type { IFooterModel, INavigationModel } from "@models/travel.model"
import { FooterSection } from "@views/sections/FooterSection"
import { NavbarSection } from "@views/sections/NavbarSection"

/** Props for the primary application layout shell. */
export interface MainLayoutProps {
    readonly navbar: INavigationModel
    readonly footer: IFooterModel
    readonly children: React.ReactNode
}

/**
 * Shared page shell wrapping `<NavbarSection>`, `<main>`, and `<FooterSection>`.
 *
 * @param props - Narrow navigation & footer slices and page body children.
 */
export function MainLayout({ navbar, footer, children }: MainLayoutProps) {
    return (
        <>
            <NavbarSection model={navbar} />
            <main className="relative overflow-hidden">{children}</main>
            <FooterSection model={footer} />
        </>
    )
}
