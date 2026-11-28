import Image from "next/image"

import type { IGuideModel } from "@models/travel.model"
import { Badge } from "@views/components/ui/badge"
import { Card } from "@views/components/ui/card"

/** Props for the Guide trail navigation section. */
export interface GuideSectionProps {
    readonly model: IGuideModel
}

/**
 * Trail guide editorial section with scenic boat visual and floating coss ui `Card`
 * displaying live route progress.
 *
 * @param props - Narrow `IGuideModel` domain slice (ISP).
 */
export function GuideSection({ model }: GuideSectionProps) {
    return (
        <section id={model.id} className="flex-center flex-col">
            <div className="padding-container max-container w-full pb-24">
                <Image src={model.campIconSrc} alt="" aria-hidden="true" width={50} height={50} />
                <p className="regular-18 -mt-1 mb-3 uppercase text-green-50">{model.eyebrow}</p>
                <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
                    <h2 className="bold-40 lg:bold-64 text-gray-90 xl:max-w-97.5">
                        {model.heading}
                    </h2>
                    <p className="regular-16 text-gray-30 xl:max-w-130">{model.description}</p>
                </div>
            </div>

            <div className="padding-container max-container w-full">
                <div className="flex-center relative w-full">
                    <Image
                        src={model.heroImageSrc}
                        alt={model.heroImageAlt}
                        width={1440}
                        height={580}
                        className="w-full rounded-3xl object-cover object-center lg:rounded-5xl"
                    />

                    <Card className="absolute flex-row gap-3 rounded-3xl border-gray-10 bg-white py-8 pr-7 pl-5 shadow-md md:left-[5%] lg:top-20">
                        <Image
                            src={model.meterIconSrc}
                            alt=""
                            aria-hidden="true"
                            width={16}
                            height={158}
                            className="h-full w-auto"
                        />

                        <div className="flex-between flex-col gap-6">
                            <div className="flex w-full flex-col">
                                <div className="flex-between w-full gap-6">
                                    <p className="regular-16 text-gray-20">
                                        {model.routeTrack.destinationLabel}
                                    </p>
                                    <Badge
                                        variant="success"
                                        className="h-auto rounded-full px-3 py-1 text-sm font-bold sm:h-auto">
                                        {model.routeTrack.duration}
                                    </Badge>
                                </div>
                                <p className="bold-20 mt-2 text-gray-90">
                                    {model.routeTrack.destinationName}
                                </p>
                            </div>

                            <div className="flex w-full flex-col">
                                <p className="regular-16 text-gray-20">
                                    {model.routeTrack.startLabel}
                                </p>
                                <h3 className="bold-20 mt-2 whitespace-nowrap text-gray-90">
                                    {model.routeTrack.startName}
                                </h3>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    )
}
