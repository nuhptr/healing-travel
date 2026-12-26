import { StaticTravelSiteRepository } from "@models/travel.data";
import type {
  FeatureAccentVariant,
  ICampSectionModel,
  IFooterModel,
  IGetAppModel,
  IGuideModel,
  INavigationModel,
  ITravelSiteRepository,
} from "@models/travel.model";
import type {
  IFeaturesPresentation,
  IHeroPresentation,
  ISeoMetadata,
} from "./travel.presentation";

export type {
  IFeaturePresentationItem,
  IFeaturesPresentation,
  IHeroPresentation,
  ISeoMetadata,
} from "./travel.presentation";

/** Open/Closed lookup map translating feature accent variants into Tailwind surface tokens. */
export const FEATURE_BADGE_SURFACE_MAP: Readonly<Record<FeatureAccentVariant, string>> = {
  green: "bg-green-50",
  orange: "bg-orange-50",
};

/**
 * Coordinates Healing Travel domain content from an injected repository into
 * view-ready presentation contracts for Astro layouts and sections.
 */
export class TravelPresenter {
  private readonly repository: ITravelSiteRepository;

  /** Initializes the presenter with an abstract site content repository (DIP). */
  public constructor(repository: ITravelSiteRepository) {
    this.repository = repository;
  }

  /** Presents page title and meta description derived from the active site model. */
  public presentSeoMetadata(): ISeoMetadata {
    const siteContent = this.repository.getSiteContent();

    return {
      title: `${siteContent.navbar.brandName} — Outdoor Camping & Trail Guide`,
      description: siteContent.hero.description,
    };
  }

  /** Presents immutable navigation bar links and brand metadata. */
  public presentNavigation(): INavigationModel {
    return this.repository.getSiteContent().navbar;
  }

  /** Presents immutable footer columns, contact channels, and social links. */
  public presentFooter(): IFooterModel {
    return this.repository.getSiteContent().footer;
  }

  /** Presents hero section copy alongside precomputed star rating indexes. */
  public presentHero(): IHeroPresentation {
    const heroModel = this.repository.getSiteContent().hero;
    const starIndexes = Array.from(
      { length: heroModel.ratingCount },
      (_unused, starIndex) => starIndex,
    );

    return { model: heroModel, starIndexes };
  }

  /** Presents camp showcase site cards and companion guidance banner. */
  public presentCamp(): ICampSectionModel {
    return this.repository.getSiteContent().camp;
  }

  /** Presents trail guide overview content and route progress overlay data. */
  public presentGuide(): IGuideModel {
    return this.repository.getSiteContent().guide;
  }

  /** Presents product features with OCP-resolved badge surface classes. */
  public presentFeatures(): IFeaturesPresentation {
    const featuresModel = this.repository.getSiteContent().features;
    const presentationItems = featuresModel.items.map((featureItem) => ({
      item: featureItem,
      badgeSurfaceClass: FEATURE_BADGE_SURFACE_MAP[featureItem.variant],
    }));

    return { model: featuresModel, items: presentationItems };
  }

  /** Presents mobile app download section copy and store button models. */
  public presentGetApp(): IGetAppModel {
    return this.repository.getSiteContent().getApp;
  }
}

/** Factory creating a TravelPresenter wired to the default static repository or a custom override. */
export function createTravelPresenter(
  repository: ITravelSiteRepository = new StaticTravelSiteRepository(),
): TravelPresenter {
  return new TravelPresenter(repository);
}
