import type { IFeaturesModel, IGetAppModel, IHeroModel } from "@models/landing.model";

/** Concrete hero section dataset backing the primary landing headline and location card. */
export const HERO_DATA: IHeroModel = {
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
};

/** Concrete product features dataset backing the capability grid and phone mockup. */
export const FEATURES_DATA: IFeaturesModel = {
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
};

/** Concrete mobile app download dataset backing the Get App call-to-action section. */
export const GET_APP_DATA: IGetAppModel = {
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
};
