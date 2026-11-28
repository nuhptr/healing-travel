import Image from "next/image"
import type * as React from "react"

import type { IFooterModel } from "@models/travel.model"
import { BrandLogo } from "@views/components/BrandLogo"
import { Separator } from "@views/components/ui/separator"

/** Props for the site footer section. */
export interface FooterSectionProps {
    readonly model: IFooterModel
}

/** Props for an internal titled footer column container. */
interface FooterColumnProps {
    readonly title: string
    readonly children: React.ReactNode
}

/**
 * Titled vertical column helper for footer navigation, contacts, and socials.
 */
function FooterColumn({ title, children }: FooterColumnProps) {
    return (
        <div className="flex flex-col gap-5">
            <h3 className="bold-18 whitespace-nowrap text-gray-90">{title}</h3>
            {children}
        </div>
    )
}

/**
 * Multi-column site footer with brand identity, navigation groups, contact links,
 * social channels, and a coss ui `Separator`.
 *
 * @param props - Narrow `IFooterModel` domain slice (ISP).
 */
export function FooterSection({ model }: FooterSectionProps) {
    return (
        <footer id="footer" className="flex-center mb-12">
            <div className="padding-container max-container flex w-full flex-col gap-12">
                <div className="flex flex-col items-start justify-center gap-[10%] md:flex-row">
                    <BrandLogo
                        logoSrc={model.brandLogoSrc}
                        brandName={model.brandName}
                        className="mb-10"
                    />

                    <div className="flex w-full flex-wrap gap-10 sm:justify-between md:flex-1">
                        {model.columns.map((column) => (
                            <FooterColumn title={column.title} key={column.title}>
                                <ul className="regular-14 flex flex-col gap-4 text-gray-30">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="transition-colors hover:text-gray-90">
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </FooterColumn>
                        ))}

                        <FooterColumn title={model.contact.title}>
                            <div className="flex flex-col gap-4">
                                {model.contact.items.map((item) => (
                                    <a
                                        href={item.href}
                                        key={item.label}
                                        className="flex gap-4 transition-colors hover:text-gray-90 md:flex-col lg:flex-row">
                                        <span className="regular-14 whitespace-nowrap text-gray-30">
                                            {item.label}:
                                        </span>
                                        <span className="medium-14 whitespace-nowrap text-blue-70">
                                            {item.value}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </FooterColumn>

                        <FooterColumn title={model.socials.title}>
                            <ul className="regular-14 flex gap-4">
                                {model.socials.links.map((social) => (
                                    <li key={social.name}>
                                        <a
                                            href={social.href}
                                            aria-label={social.name}
                                            className="inline-flex rounded-full p-1 transition-opacity hover:opacity-75">
                                            <Image
                                                src={social.iconSrc}
                                                alt=""
                                                aria-hidden="true"
                                                width={24}
                                                height={24}
                                            />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </FooterColumn>
                    </div>
                </div>

                <Separator className="bg-gray-20/40" />

                <p className="regular-14 w-full text-center text-gray-30">
                    &copy; {model.copyright}
                </p>
            </div>
        </footer>
    )
}
