import Image from "next/image"

import { cn } from "@lib/utils"
import type { IFeaturesModel } from "@models/travel.model"
import { TravelViewModel } from "@viewmodels/travel.viewmodel"

/** Props for the Features grid section. */
export interface FeaturesSectionProps {
    readonly model: IFeaturesModel
}

/**
 * Product features showcase with tilted mobile mockup and two-column feature grid.
 *
 * @param props - Narrow `IFeaturesModel` domain slice (ISP).
 */
export function FeaturesSection({ model }: FeaturesSectionProps) {
    return (
        <section
            id={model.id}
            className="flex-center flex-col overflow-hidden bg-feature-bg bg-center bg-no-repeat py-24">
            <div className="max-container padding-container relative flex w-full justify-end">
                <div className="flex flex-1 lg:min-h-225">
                    <Image
                        src={model.phoneImageSrc}
                        alt="Healing Travel mobile offline map preview"
                        width={440}
                        height={1000}
                        className="feature-phone"
                    />
                </div>

                <div className="z-20 flex w-full flex-col lg:w-3/5">
                    <div className="relative">
                        <Image
                            src={model.campIconSrc}
                            alt=""
                            aria-hidden="true"
                            width={50}
                            height={50}
                            className="absolute -top-7 -left-1.25 w-10 lg:w-12.5"
                        />
                        <h2 className="bold-40 lg:bold-64 text-gray-90">{model.heading}</h2>
                    </div>

                    <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:mt-20 lg:gap-20">
                        {model.items.map((feature) => (
                            <li
                                key={feature.id}
                                className="flex w-full flex-1 flex-col items-start">
                                <div
                                    className={cn(
                                        "rounded-full p-4 lg:p-7",
                                        TravelViewModel.getFeatureBadgeClass(feature.variant),
                                    )}>
                                    <Image
                                        src={feature.iconSrc}
                                        alt=""
                                        aria-hidden="true"
                                        width={28}
                                        height={28}
                                    />
                                </div>
                                <h3 className="bold-20 lg:bold-32 mt-5 capitalize text-gray-90">
                                    {feature.title}
                                </h3>
                                <p className="regular-16 mt-5 bg-white/80 text-gray-30 lg:mt-7.5 lg:bg-transparent">
                                    {feature.description}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
