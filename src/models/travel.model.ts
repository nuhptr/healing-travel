/**
 * Immutable domain contracts for the Healing Travel camping & outdoor site.
 */

/** Single top-level navigation destination. */
export interface INavLink {
    readonly key: string
    readonly label: string
    readonly href: string
}

/** Header navigation domain model. */
export interface INavigationModel {
    readonly brandLogoSrc: string
    readonly brandName: string
    readonly links: readonly INavLink[]
    readonly loginLabel: string
}

/** Titled group of links displayed in the footer. */
export interface IFooterLinkColumn {
    readonly title: string
    readonly links: readonly { readonly label: string; readonly href: string }[]
}

/** Complete footer domain model. */
export interface IFooterModel {
    readonly brandLogoSrc: string
    readonly brandName: string
    readonly columns: readonly IFooterLinkColumn[]
    readonly contact: {
        readonly title: string
        readonly items: readonly {
            readonly label: string
            readonly value: string
            readonly href: string
        }[]
    }
    readonly socials: {
        readonly title: string
        readonly links: readonly {
            readonly name: string
            readonly iconSrc: string
            readonly href: string
        }[]
    }
    readonly copyright: string
}

/** Floating location telemetry card displayed in the Hero section. */
export interface IHeroLocationCard {
    readonly label: string
    readonly title: string
    readonly metrics: readonly { readonly label: string; readonly value: string }[]
}

/** Hero section domain model. */
export interface IHeroModel {
    readonly id: string
    readonly campIconSrc: string
    readonly headline: string
    readonly description: string
    readonly ratingCount: number
    readonly reviewCountText: string
    readonly reviewLabel: string
    readonly primaryCtaLabel: string
    readonly primaryCtaHref: string
    readonly secondaryCtaLabel: string
    readonly howItWorksSteps: readonly string[]
    readonly locationCard: IHeroLocationCard
}

/** Participant avatar metadata for a camp site. */
export interface ICampParticipant {
    readonly id: string
    readonly name: string
    readonly initials: string
    readonly avatarSrc: string
}

/** Single featured camping location card. */
export interface ICampSite {
    readonly id: string
    readonly backgroundClass: string
    readonly title: string
    readonly subtitle: string
    readonly peopleJoined: string
    readonly participants: readonly ICampParticipant[]
}

/** Camp showcase section domain model. */
export interface ICampSectionModel {
    readonly id: string
    readonly sites: readonly ICampSite[]
    readonly banner: {
        readonly strongPrefix: string
        readonly headingRemainder: string
        readonly description: string
        readonly quoteIconSrc: string
    }
}

/** Guide section domain model. */
export interface IGuideModel {
    readonly id: string
    readonly campIconSrc: string
    readonly eyebrow: string
    readonly heading: string
    readonly description: string
    readonly heroImageSrc: string
    readonly heroImageAlt: string
    readonly meterIconSrc: string
    readonly routeTrack: {
        readonly destinationLabel: string
        readonly duration: string
        readonly destinationName: string
        readonly startLabel: string
        readonly startName: string
    }
}

/** Supported accent variants for feature icon badges. */
export type FeatureAccentVariant = "green" | "orange"

/** Single product feature item. */
export interface IFeatureItem {
    readonly id: string
    readonly title: string
    readonly iconSrc: string
    readonly variant: FeatureAccentVariant
    readonly description: string
}

/** Features section domain model. */
export interface IFeaturesModel {
    readonly id: string
    readonly campIconSrc: string
    readonly phoneImageSrc: string
    readonly heading: string
    readonly items: readonly IFeatureItem[]
}

/** Get App call-to-action section domain model. */
export interface IGetAppModel {
    readonly id: string
    readonly heading: string
    readonly subtitle: string
    readonly phonesImageSrc: string
    readonly buttons: readonly {
        readonly id: string
        readonly title: string
        readonly iconSrc: string
        readonly variant: "white" | "dark-outline"
        readonly href: string
    }[]
}

/** Aggregate root model for the entire Healing Travel application. */
export interface ITravelSiteModel {
    readonly navbar: INavigationModel
    readonly footer: IFooterModel
    readonly hero: IHeroModel
    readonly camp: ICampSectionModel
    readonly guide: IGuideModel
    readonly features: IFeaturesModel
    readonly getApp: IGetAppModel
}
