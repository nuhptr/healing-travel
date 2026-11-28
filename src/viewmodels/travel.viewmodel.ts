import { HEALING_TRAVEL_SITE_MODEL } from "@models/travel.data"
import type {
    FeatureAccentVariant,
    ICampSectionModel,
    IFeaturesModel,
    IFooterModel,
    IGetAppModel,
    IGuideModel,
    IHeroModel,
    INavigationModel,
    ITravelSiteModel,
} from "@models/travel.model"

/**
 * Unified ViewModel exposing narrow, read-only presentation slices (ISP)
 * from any injected `ITravelSiteModel` implementation (DIP).
 */
export class TravelViewModel {
    constructor(private readonly model: ITravelSiteModel) {}

    /** Narrow slice for the Navbar section. */
    get navbar(): INavigationModel {
        return this.model.navbar
    }

    /** Narrow slice for the Footer section. */
    get footer(): IFooterModel {
        return this.model.footer
    }

    /** Narrow slice for the Hero section. */
    get hero(): IHeroModel {
        return this.model.hero
    }

    /** Derived star index list for accessible rating rendering. */
    get heroStarIndexes(): readonly number[] {
        return Array.from({ length: this.model.hero.ratingCount }, (_, index) => index)
    }

    /** Narrow slice for the Camp showcase section. */
    get camp(): ICampSectionModel {
        return this.model.camp
    }

    /** Narrow slice for the Guide section. */
    get guide(): IGuideModel {
        return this.model.guide
    }

    /** Narrow slice for the Features section. */
    get features(): IFeaturesModel {
        return this.model.features
    }

    /** Narrow slice for the Get App section. */
    get getApp(): IGetAppModel {
        return this.model.getApp
    }

    /**
     * Resolves the icon badge background class for a feature accent variant.
     *
     * @param variant - Semantic accent variant from the domain model.
     * @returns Tailwind utility class for the badge surface.
     */
    static getFeatureBadgeClass(variant: FeatureAccentVariant): string {
        return variant === "orange" ? "bg-orange-50" : "bg-green-50"
    }
}

/**
 * Factory creating a `TravelViewModel` backed by the default Healing Travel dataset.
 *
 * @param model - Optional custom site model implementation.
 * @returns Configured `TravelViewModel` instance.
 */
export function createTravelViewModel(
    model: ITravelSiteModel = HEALING_TRAVEL_SITE_MODEL,
): TravelViewModel {
    return new TravelViewModel(model)
}
