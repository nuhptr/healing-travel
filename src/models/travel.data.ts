import type { ICampParticipant, ITravelSiteModel } from "./travel.model"

const CAMP_PARTICIPANTS: readonly ICampParticipant[] = [
    { id: "p-1", name: "Nadia Pratama", initials: "NP", avatarSrc: "/images/avatars/person-1.png" },
    { id: "p-2", name: "Raka Wijaya", initials: "RW", avatarSrc: "/images/avatars/person-2.png" },
    { id: "p-3", name: "Siti Rahma", initials: "SR", avatarSrc: "/images/avatars/person-3.png" },
    { id: "p-4", name: "Dimas Putra", initials: "DP", avatarSrc: "/images/avatars/person-4.png" },
]

/**
 * Concrete Healing Travel dataset backing navigation, footer, and all landing sections.
 */
export const HEALING_TRAVEL_SITE_MODEL: ITravelSiteModel = {
    navbar: {
        brandLogoSrc: "/brand/hilink-logo.svg",
        brandName: "Healing Travel",
        loginLabel: "Login",
        links: [
            { key: "home", label: "Home", href: "#hero" },
            { key: "how_it_works", label: "How It Works?", href: "#guide" },
            { key: "services", label: "Services", href: "#camp" },
            { key: "features", label: "Features", href: "#features" },
            { key: "contact_us", label: "Contact Us", href: "#footer" },
        ],
    },
    footer: {
        brandLogoSrc: "/brand/hilink-logo.svg",
        brandName: "Healing Travel",
        columns: [
            {
                title: "Learn More",
                links: [
                    { label: "About Healing Travel", href: "#hero" },
                    { label: "Press Releases", href: "#camp" },
                    { label: "Environment", href: "#guide" },
                    { label: "Jobs", href: "#features" },
                    { label: "Privacy Policy", href: "#footer" },
                    { label: "Contact Us", href: "#footer" },
                ],
            },
            {
                title: "Our Community",
                links: [
                    { label: "Climbing Community", href: "#camp" },
                    { label: "Hiking Trails", href: "#guide" },
                    { label: "Healing Travel for Business", href: "#features" },
                    { label: "Healing Travel for Education", href: "#get-app" },
                ],
            },
        ],
        contact: {
            title: "Contact Us",
            items: [
                { label: "Admin Officer", value: "123-456-7890", href: "tel:1234567890" },
                {
                    label: "Email Officer",
                    value: "hello@healingtravel.camp",
                    href: "mailto:hello@healingtravel.camp",
                },
            ],
        },
        socials: {
            title: "Social",
            links: [
                { name: "Facebook", iconSrc: "/icons/socials/facebook.svg", href: "#footer" },
                { name: "Instagram", iconSrc: "/icons/socials/instagram.svg", href: "#footer" },
                { name: "Twitter", iconSrc: "/icons/socials/twitter.svg", href: "#footer" },
                { name: "YouTube", iconSrc: "/icons/socials/youtube.svg", href: "#footer" },
                { name: "WordPress", iconSrc: "/icons/socials/wordpress.svg", href: "#footer" },
            ],
        },
        copyright: "2026 Healing Travel | All rights reserved",
    },
    hero: {
        id: "hero",
        campIconSrc: "/icons/camp.svg",
        headline: "Explore, Learn, and Have Fun at Healing Travel!",
        description:
            "Uncover the wonders of the natural world with hiking, wildlife exploration, and arts and crafts. Tailored programs for all ages ensure an amazing, age-appropriate adventure.",
        ratingCount: 5,
        reviewCountText: "198k",
        reviewLabel: "Excellent Reviews",
        primaryCtaLabel: "Download App",
        primaryCtaHref: "#get-app",
        secondaryCtaLabel: "How we work?",
        howItWorksSteps: [
            "Pick a verified mountain or valley camp route curated by our climbing community.",
            "Download offline topographic maps and AR trail markers before losing signal.",
            "Share live itinerary checkpoints with your group and hike with confidence.",
        ],
        locationCard: {
            label: "Location",
            title: "Rinjani Mount",
            metrics: [
                { label: "Distance", value: "32 km" },
                { label: "Elevation", value: "3.726 m" },
            ],
        },
    },
    camp: {
        id: "camp",
        sites: [
            {
                id: "putuk-truno",
                backgroundClass: "bg-camp-1",
                title: "Putuk Truno Camp",
                subtitle: "Prigen, Pasuruan",
                peopleJoined: "50+ Joined",
                participants: CAMP_PARTICIPANTS,
            },
            {
                id: "hidden-valley",
                backgroundClass: "bg-camp-2",
                title: "Hidden Valley Hills",
                subtitle: "Purwakarta, Jawa Barat",
                peopleJoined: "100+ Joined",
                participants: CAMP_PARTICIPANTS,
            },
        ],
        banner: {
            strongPrefix: "Feeling Lost ",
            headingRemainder: "And Not Knowing The Way?",
            description:
                "Starting from the anxiety of the climbers when visiting a new climbing location, the possibility of getting lost is very large. That's why we are here for those of you who want to start adventure",
            quoteIconSrc: "/icons/quote.svg",
        },
    },
    guide: {
        id: "guide",
        campIconSrc: "/icons/camp.svg",
        eyebrow: "We are here for you",
        heading: "Guide You to Easy Path",
        description:
            "Only with the Healing Travel application you will no longer get lost again, because we already support offline maps when there is no internet connection in the field. Invite your friends and relatives to have fun in the wilderness through the valley and reach the top of the mountain.",
        heroImageSrc: "/images/boat.png",
        heroImageAlt: "Boat paddling across a tranquil mountain river",
        meterIconSrc: "/icons/meter.svg",
        routeTrack: {
            destinationLabel: "Destination",
            duration: "48 min",
            destinationName: "Mahakam River",
            startLabel: "Start track",
            startName: "Wanorojo, Pasuruan",
        },
    },
    features: {
        id: "features",
        campIconSrc: "/icons/camp.svg",
        phoneImageSrc: "/images/phone.png",
        heading: "Our Features",
        items: [
            {
                id: "offline-maps",
                title: "Real maps can be offline",
                iconSrc: "/icons/map.svg",
                variant: "green",
                description:
                    "We provide a solution for you to be able to use our application when climbing, yes offline maps you can use at any time there is no signal at the location",
            },
            {
                id: "adventure-schedule",
                title: "Set an adventure schedule",
                iconSrc: "/icons/calendar.svg",
                variant: "green",
                description:
                    "Schedule an adventure with friends. On holidays, there are many interesting offers from Healing Travel. That way, there's no more discussion",
            },
            {
                id: "augmented-reality",
                title: "Technology using augment reality",
                iconSrc: "/icons/tech.svg",
                variant: "green",
                description:
                    "Technology uses augmented reality as a guide to your hiking trail in the forest to the top of the mountain. Already supported by the latest technology without an internet connection",
            },
            {
                id: "new-locations",
                title: "Many new locations every month",
                iconSrc: "/icons/location.svg",
                variant: "orange",
                description:
                    "Lots of new locations every month, because we have a worldwide community of climbers who share their best experiences with climbing",
            },
        ],
    },
    getApp: {
        id: "get-app",
        heading: "Get for free now!",
        subtitle: "Available on iOS and Android",
        phonesImageSrc: "/images/phones.png",
        buttons: [
            {
                id: "ios-store",
                title: "App Store",
                iconSrc: "/icons/apple.svg",
                variant: "white",
                href: "#get-app",
            },
            {
                id: "play-store",
                title: "Play Store",
                iconSrc: "/icons/android.svg",
                variant: "dark-outline",
                href: "#get-app",
            },
        ],
    },
}
