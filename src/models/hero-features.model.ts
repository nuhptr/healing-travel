/** Single distance or elevation metric shown inside the hero location card. */
export interface IHeroMetric {
  readonly label: string;
  readonly value: string;
}

/** Floating destination summary card displayed over the hero map backdrop. */
export interface IHeroLocationCard {
  readonly label: string;
  readonly title: string;
  readonly metrics: readonly IHeroMetric[];
}

/** Domain contract for the landing page hero section and onboarding dialog content. */
export interface IHeroModel {
  readonly id: string;
  readonly campIconSrc: string;
  readonly headline: string;
  readonly description: string;
  readonly ratingCount: number;
  readonly reviewCountText: string;
  readonly reviewLabel: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly secondaryCtaLabel: string;
  readonly howItWorksSteps: readonly string[];
  readonly locationCard: IHeroLocationCard;
}

/** Supported visual accent variants for feature icon badges. */
export type FeatureAccentVariant = "green" | "orange";

/** Single product capability entry rendered in the features grid. */
export interface IFeatureItem {
  readonly id: string;
  readonly title: string;
  readonly iconSrc: string;
  readonly variant: FeatureAccentVariant;
  readonly description: string;
}

/** Domain contract for the product features section and phone mockup showcase. */
export interface IFeaturesModel {
  readonly id: string;
  readonly campIconSrc: string;
  readonly phoneImageSrc: string;
  readonly heading: string;
  readonly items: readonly IFeatureItem[];
}

/** Mobile app store download button configuration for the Get App section. */
export interface IStoreDownloadButton {
  readonly id: string;
  readonly title: string;
  readonly iconSrc: string;
  readonly variant: "white" | "dark-outline";
  readonly href: string;
}

/** Domain contract for the mobile app download call-to-action section. */
export interface IGetAppModel {
  readonly id: string;
  readonly heading: string;
  readonly subtitle: string;
  readonly phonesImageSrc: string;
  readonly buttons: readonly IStoreDownloadButton[];
}
