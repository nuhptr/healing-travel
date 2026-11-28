import Image from "next/image"

import { cn } from "@lib/utils"
import type { ICampSectionModel } from "@models/travel.model"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@views/components/ui/avatar"
import { Badge } from "@views/components/ui/badge"

/** Props for the Camp showcase section. */
export interface CampSectionProps {
    readonly model: ICampSectionModel
}

/**
 * Horizontal camp destination gallery with coss ui `AvatarGroup` participant stacks
 * and an overlapping quote callout banner.
 *
 * @param props - Narrow `ICampSectionModel` domain slice (ISP).
 */
export function CampSection({ model }: CampSectionProps) {
    return (
        <section
            id={model.id}
            className="max-container padding-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20">
            <div
                role="region"
                aria-label="Featured camping sites"
                tabIndex={0}
                className="hide-scrollbar flex h-85 w-full items-start justify-start gap-8 overflow-x-auto rounded-3xl lg:h-100 lg:rounded-5xl xl:h-160">
                {model.sites.map((site) => (
                    <article
                        key={site.id}
                        className={cn(
                            "h-full w-full min-w-80 shrink-0 rounded-3xl bg-cover bg-center bg-no-repeat sm:min-w-170 lg:min-w-275 lg:rounded-5xl",
                            site.backgroundClass,
                        )}>
                        <div className="flex h-full flex-col items-start justify-between p-6 lg:px-20 lg:py-10">
                            <div className="flex-center gap-4">
                                <div className="rounded-full bg-green-50 p-4 shadow-md">
                                    <Image
                                        src="/icons/folded-map.svg"
                                        alt=""
                                        aria-hidden="true"
                                        width={28}
                                        height={28}
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="bold-18 text-white">{site.title}</h3>
                                    <p className="regular-14 text-white/90">{site.subtitle}</p>
                                </div>
                            </div>

                            <div className="flex-center gap-4 sm:gap-6">
                                <AvatarGroup className="[--avatar-size:2.75rem]">
                                    {site.participants.map((participant) => (
                                        <Avatar key={participant.id}>
                                            <AvatarImage
                                                src={participant.avatarSrc}
                                                alt={participant.name}
                                            />
                                            <AvatarFallback className="bg-green-90 text-xs text-white">
                                                {participant.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                    ))}
                                </AvatarGroup>

                                <Badge
                                    variant="secondary"
                                    className="h-auto rounded-full bg-black/45 px-4 py-1.5 text-white backdrop-blur-xs sm:h-auto">
                                    <span className="bold-16 md:bold-20">{site.peopleJoined}</span>
                                </Badge>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="flex-end mt-10 lg:-mt-60 lg:mr-6">
                <div className="relative w-full overflow-hidden rounded-3xl bg-green-50 p-8 shadow-lg lg:max-w-125 xl:max-w-183.5 xl:rounded-5xl xl:px-16 xl:py-20">
                    <h2 className="regular-24 md:regular-32 2xl:regular-64 capitalize text-white">
                        <strong>{model.banner.strongPrefix}</strong>
                        {model.banner.headingRemainder}
                    </h2>
                    <p className="regular-14 xl:regular-16 mt-5 text-white/95">
                        {model.banner.description}
                    </p>
                    <Image
                        src={model.banner.quoteIconSrc}
                        alt=""
                        aria-hidden="true"
                        width={186}
                        height={219}
                        className="camp-quote"
                    />
                </div>
            </div>
        </section>
    )
}
