import Image from "next/image"

import type { IGetAppModel } from "@models/travel.model"
import { ActionButton } from "@views/components/ActionButton"

/** Props for the mobile app download banner section. */
export interface GetAppSectionProps {
    readonly model: IGetAppModel
}

/**
 * Call-to-action banner inviting visitors to download Healing Travel on iOS and Android.
 *
 * @param props - Narrow `IGetAppModel` domain slice (ISP).
 */
export function GetAppSection({ model }: GetAppSectionProps) {
    return (
        <section
            id={model.id}
            className="flex-center max-container padding-container w-full flex-col pb-25">
            <div className="get-app">
                <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-8">
                    <h2 className="bold-40 lg:bold-64 xl:max-w-80">{model.heading}</h2>
                    <p className="regular-16 text-gray-10">{model.subtitle}</p>
                    <div className="flex w-full flex-col gap-3 sm:max-w-md xl:max-w-none xl:flex-row">
                        {model.buttons.map((button) => (
                            <ActionButton
                                key={button.id}
                                title={button.title}
                                iconSrc={button.iconSrc}
                                tone={button.variant === "white" ? "white" : "darkOutline"}
                                full
                                render={<a href={button.href} />}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex flex-1 items-center justify-end">
                    <Image
                        src={model.phonesImageSrc}
                        alt="Healing Travel iOS and Android app screens"
                        width={550}
                        height={870}
                    />
                </div>
            </div>
        </section>
    )
}
