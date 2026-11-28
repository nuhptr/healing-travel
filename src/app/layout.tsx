import type { Metadata } from "next"
import localFont from "next/font/local"
import type * as React from "react"

import "@styles/globals.css"

import { createTravelViewModel } from "@viewmodels/travel.viewmodel"
import { MainLayout } from "@views/layouts/MainLayout"

const aeonik = localFont({
    src: [
        { path: "./fonts/Aeonik-Light.otf", weight: "300", style: "normal" },
        { path: "./fonts/Aeonik-Regular.otf", weight: "400", style: "normal" },
        { path: "./fonts/Aeonik-Medium.otf", weight: "500", style: "normal" },
        { path: "./fonts/Aeonik-Bold.otf", weight: "700", style: "normal" },
        { path: "./fonts/Aeonik-Black.otf", weight: "900", style: "normal" },
    ],
    variable: "--font-aeonik",
    display: "swap",
})

/** Root SEO metadata for the Healing Travel camping website. */
export const metadata: Metadata = {
    title: "Healing Travel | Explore, Learn, and Have Fun Camping",
    description:
        "Plan your next mountain camping adventure with offline maps, AR trail guides, and verified outdoor communities.",
}

/**
 * Next.js App Router root layout binding `TravelViewModel` to `MainLayout`.
 *
 * @param props - Active route children.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const vm = createTravelViewModel()

    return (
        <html lang="en" className={aeonik.variable}>
            <body suppressHydrationWarning>
                <MainLayout navbar={vm.navbar} footer={vm.footer}>
                    {children}
                </MainLayout>
            </body>
        </html>
    )
}
