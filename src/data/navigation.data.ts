import type { IFooterModel, INavigationModel } from "@models/navigation.model";

/** Concrete navigation bar dataset for the Healing Travel header and mobile drawer. */
export const NAVIGATION_DATA: INavigationModel = {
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
};

/** Concrete global footer dataset including link columns, contacts, and social profiles. */
export const FOOTER_DATA: IFooterModel = {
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
};
