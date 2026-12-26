import type {
  ICampSectionModel,
  IFeaturesModel,
  IGetAppModel,
  IGuideModel,
  IHeroModel,
} from "./landing.model";
import type { IFooterModel, INavigationModel } from "./navigation.model";

export * from "./landing.model";
export * from "./navigation.model";

/** Aggregate domain model representing the complete Healing Travel landing site. */
export interface ITravelSiteModel {
  readonly navbar: INavigationModel;
  readonly footer: IFooterModel;
  readonly hero: IHeroModel;
  readonly camp: ICampSectionModel;
  readonly guide: IGuideModel;
  readonly features: IFeaturesModel;
  readonly getApp: IGetAppModel;
}

/**
 * Dependency-inversion repository contract supplying Healing Travel site content
 * to presenters without coupling them to a concrete static or remote data source.
 */
export interface ITravelSiteRepository {
  /** Retrieves the complete immutable Healing Travel site content model. */
  getSiteContent(): ITravelSiteModel;
}
