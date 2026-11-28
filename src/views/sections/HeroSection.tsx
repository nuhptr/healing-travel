"use client"

import Image from "next/image"
import { CompassIcon, MapPinIcon, XIcon } from "lucide-react"

import type { IHeroModel } from "@models/travel.model"
import { useHeroControls } from "@viewmodels/interactive.hooks"
import { ActionButton } from "@views/components/ActionButton"
import { Badge } from "@views/components/ui/badge"
import { Button } from "@views/components/ui/button"
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from "@views/components/ui/card"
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

/** Props for the Hero landing section. */
export interface HeroSectionProps {
    readonly model: IHeroModel
    readonly starIndexes: readonly number[]
}

/**
 * Above-the-fold Hero section featuring headline, rating proof, coss ui CTAs,
 * interactive location telemetry `Card`, and "How we work?" walkthrough `Dialog`.
 *
 * @param props - Narrow `IHeroModel` slice and derived star indices.
 */
export function HeroSection({ model, starIndexes }: HeroSectionProps) {
    const {
        locationCardVisible,
        dismissLocationCard,
        restoreLocationCard,
        howItWorksOpen,
        setHowItWorksOpen,
    } = useHeroControls()

    const { locationCard } = model

    return (
        <section
            id={model.id}
            className="max-container padding-container relative flex flex-col gap-20 py-10 pb-32 md:gap-28 lg:py-20 xl:flex-row">
            <div className="hero-map" aria-hidden="true" />

            {/* Left copy & actions */}
            <div className="relative z-20 flex-1 flex-col xl:max-w-1/2">
                <Image
                    src={model.campIconSrc}
                    alt=""
                    aria-hidden="true"
                    width={50}
                    height={50}
                    className="absolute -top-7.5 -left-1.25 w-10 lg:w-12.5"
                />

                <h1 className="bold-52 lg:bold-88 text-gray-90 w-11/12">{model.headline}</h1>

                <p className="regular-16 mt-6 leading-relaxed text-gray-30 xl:max-w-130">
                    {model.description}
                </p>

                <div className="my-11 flex flex-wrap items-center gap-5">
                    <div
                        className="flex items-center gap-2"
                        aria-label={`${model.ratingCount} out of 5 stars`}>
                        {starIndexes.map((index) => (
                            <Image
                                key={index}
                                src="/icons/star.svg"
                                alt=""
                                aria-hidden="true"
                                width={24}
                                height={24}
                            />
                        ))}
                    </div>

                    <p className="bold-16 lg:bold-20 text-blue-70">
                        {model.reviewCountText}
                        <span className="regular-16 lg:regular-20 ml-1">{model.reviewLabel}</span>
                    </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row">
                    <ActionButton
                        title={model.primaryCtaLabel}
                        tone="green"
                        render={<a href={model.primaryCtaHref} />}
                    />
                    <ActionButton
                        title={model.secondaryCtaLabel}
                        iconSrc="/icons/play.svg"
                        tone="whiteText"
                        onClick={() => setHowItWorksOpen(true)}
                    />
                </div>
            </div>

            {/* Right floating location telemetry overlay */}
            <div className="relative z-20 flex flex-1 items-start xl:absolute xl:top-20 xl:left-[52%]">
                {locationCardVisible ? (
                    <Card className="relative z-20 w-67 gap-6 rounded-3xl border-white/10 bg-green-90 text-white shadow-xl">
                        <CardHeader className="px-7 pt-7 pb-0">
                            <p className="regular-16 text-gray-20">{locationCard.label}</p>
                            <CardTitle className="bold-20 text-white">
                                {locationCard.title}
                            </CardTitle>
                            <CardAction>
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    onClick={dismissLocationCard}
                                    aria-label={`Hide ${locationCard.title} telemetry card`}
                                    className="rounded-full text-gray-20 hover:bg-white/10 hover:text-white">
                                    <XIcon className="size-4" aria-hidden="true" />
                                </Button>
                            </CardAction>
                        </CardHeader>

                        <CardPanel className="flex-between px-7 pt-2 pb-7">
                            {locationCard.metrics.map((metric) => (
                                <div key={metric.label} className="flex flex-col">
                                    <p className="regular-16 text-gray-20">{metric.label}</p>
                                    <p className="bold-20 text-white">{metric.value}</p>
                                </div>
                            ))}
                        </CardPanel>
                    </Card>
                ) : (
                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={restoreLocationCard}
                        className="relative z-20 rounded-full bg-green-90 px-5 text-white hover:bg-black">
                        <MapPinIcon className="size-4 text-green-50" aria-hidden="true" />
                        <span>Show {locationCard.title}</span>
                    </Button>
                )}
            </div>

            {/* Interactive "How we work?" walkthrough dialog */}
            <Dialog open={howItWorksOpen} onOpenChange={setHowItWorksOpen}>
                <DialogPopup>
                    <DialogHeader>
                        <div className="mb-1 flex items-center gap-2">
                            <Badge variant="success" className="rounded-full px-2.5">
                                <CompassIcon className="size-3.5" aria-hidden="true" />
                                Healing Travel Guide
                            </Badge>
                        </div>
                        <DialogTitle>How Healing Travel Works</DialogTitle>
                        <DialogDescription>
                            Plan, navigate, and share mountain camping trips even without cellular
                            coverage.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogPanel>
                        <ol className="flex flex-col gap-4">
                            {model.howItWorksSteps.map((step, index) => (
                                <li
                                    key={step}
                                    className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/40 p-3.5">
                                    <span className="flex-center size-7 shrink-0 rounded-full bg-green-50 text-sm font-bold text-white">
                                        {index + 1}
                                    </span>
                                    <p className="regular-14 leading-relaxed text-gray-50">
                                        {step}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </DialogPanel>

                    <DialogFooter>
                        <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
                        <DialogClose
                            nativeButton={false}
                            render={
                                <Button
                                    render={<a href={model.primaryCtaHref} />}
                                    className="bg-green-50 text-white hover:bg-green-50/90"
                                />
                            }>
                            Get the App
                        </DialogClose>
                    </DialogFooter>
                </DialogPopup>
            </Dialog>
        </section>
    )
}
