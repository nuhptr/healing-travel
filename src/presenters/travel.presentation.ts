import type { IFeatureItem, IFeaturesModel, IHeroModel } from "@models/travel.model";

/** Document metadata presented to the base Astro layout for SEO and social previews. */
export interface ISeoMetadata {
  readonly title: string;
  readonly description: string;
}

/** Presentation contract combining hero domain data with precomputed star rating indexes. */
export interface IHeroPresentation {
  readonly model: IHeroModel;
  readonly starIndexes: readonly number[];
}

/** Presentation entry pairing a feature item with its resolved badge surface class. */
export interface IFeaturePresentationItem {
  readonly item: IFeatureItem;
  readonly badgeSurfaceClass: string;
}

/** Presentation contract for the features section with resolved icon badge styles. */
export interface IFeaturesPresentation {
  readonly model: IFeaturesModel;
  readonly items: readonly IFeaturePresentationItem[];
}
