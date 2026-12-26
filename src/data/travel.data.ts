import {
  CAMP_DATA,
  FEATURES_DATA,
  GET_APP_DATA,
  GUIDE_DATA,
  HERO_DATA,
} from "./landing.data";
import { FOOTER_DATA, NAVIGATION_DATA } from "./navigation.data";
import type { ITravelSiteModel, ITravelSiteRepository } from "@models/travel.model";

/**
 * Concrete Healing Travel dataset backing navigation, footer, and all landing sections.
 */
export const HEALING_TRAVEL_SITE_MODEL: ITravelSiteModel = {
  navbar: NAVIGATION_DATA,
  footer: FOOTER_DATA,
  hero: HERO_DATA,
  camp: CAMP_DATA,
  guide: GUIDE_DATA,
  features: FEATURES_DATA,
  getApp: GET_APP_DATA,
};

/**
 * Static in-memory implementation of ITravelSiteRepository used for build-time Astro rendering.
 */
export class StaticTravelSiteRepository implements ITravelSiteRepository {
  private readonly siteModel: ITravelSiteModel;

  /** Creates a static repository serving the supplied immutable site content model. */
  public constructor(siteModel: ITravelSiteModel = HEALING_TRAVEL_SITE_MODEL) {
    this.siteModel = siteModel;
  }

  /** Returns the complete immutable Healing Travel site content model. */
  public getSiteContent(): ITravelSiteModel {
    return this.siteModel;
  }
}
