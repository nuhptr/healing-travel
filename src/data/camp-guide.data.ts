import type {
  ICampParticipant,
  ICampSectionModel,
  IGuideModel,
} from "@models/landing.model";

const CAMP_PARTICIPANTS: readonly ICampParticipant[] = [
  {
    id: "p-1",
    name: "Nadia Pratama",
    initials: "NP",
    avatarSrc: "/images/avatars/person-1.png",
  },
  {
    id: "p-2",
    name: "Raka Wijaya",
    initials: "RW",
    avatarSrc: "/images/avatars/person-2.png",
  },
  {
    id: "p-3",
    name: "Siti Rahma",
    initials: "SR",
    avatarSrc: "/images/avatars/person-3.png",
  },
  {
    id: "p-4",
    name: "Dimas Putra",
    initials: "DP",
    avatarSrc: "/images/avatars/person-4.png",
  },
];

/** Concrete camp showcase dataset backing the horizontal site gallery and callout banner. */
export const CAMP_DATA: ICampSectionModel = {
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
};

/** Concrete trail guide section dataset backing the offline map overview and route track. */
export const GUIDE_DATA: IGuideModel = {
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
};
