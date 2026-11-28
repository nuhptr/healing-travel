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
            className="2xl:max-container relative flex flex-col py-10 lg:mb-10 lg:py-20 xl:mb-20">
            <div
                role="region"
                aria-label="Featured camping sites"
                tabIndex={0}
                className="hide-scrollbar flex h-85 w-full items-start justify-start gap-8 overflow-x-auto lg:h-100 xl:h-160">
                {model.sites.map((site) => (
                    <article
                        key={site.id}
                        className={cn(
                            "h-full w-full min-w-80 shrink-0 bg-cover bg-center bg-no-repeat sm:min-w-170 lg:min-w-275 lg:rounded-r-5xl 2xl:rounded-5xl",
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
                                <AvatarGroup className="[--avatar-size:2.5rem]">
                                    {site.participants.map((participant) => (
                                        <Avatar
                                            key={participant.id}
                                            className="ring-2 ring-white/80">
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
                                    size="lg"
                                    className="rounded-full bg-black/45 px-3.5 py-1 text-white backdrop-blur-xs">
                                    <span className="bold-16 md:bold-20">{site.peopleJoined}</span>
                                </Badge>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="flex-end mt-10 px-6 lg:-mt-60 lg:mr-6">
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
