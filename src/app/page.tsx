import { createTravelViewModel } from "@viewmodels/travel.viewmodel"
import { CampSection } from "@views/sections/CampSection"
import { FeaturesSection } from "@views/sections/FeaturesSection"
import { GetAppSection } from "@views/sections/GetAppSection"
import { GuideSection } from "@views/sections/GuideSection"
import { HeroSection } from "@views/sections/HeroSection"

/**
 * Thin App Router composition root binding `TravelViewModel` to domain Views.
 */
export default function HomePage() {
    const vm = createTravelViewModel()

    return (
        <>
            <HeroSection model={vm.hero} starIndexes={vm.heroStarIndexes} />
            <CampSection model={vm.camp} />
            <GuideSection model={vm.guide} />
            <FeaturesSection model={vm.features} />
            <GetAppSection model={vm.getApp} />
        </>
    )
}
