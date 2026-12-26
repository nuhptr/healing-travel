/** Community member avatar metadata displayed on camp site cards. */
export interface ICampParticipant {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly avatarSrc: string;
}

/** Individual camp destination card rendered in the horizontal camp showcase. */
export interface ICampSite {
  readonly id: string;
  readonly backgroundClass: string;
  readonly title: string;
  readonly subtitle: string;
  readonly peopleJoined: string;
  readonly participants: readonly ICampParticipant[];
}

/** Callout banner highlighting trail guidance beneath the camp gallery. */
export interface ICampBanner {
  readonly strongPrefix: string;
  readonly headingRemainder: string;
  readonly description: string;
  readonly quoteIconSrc: string;
}

/** Domain contract for the camp showcase section and companion callout banner. */
export interface ICampSectionModel {
  readonly id: string;
  readonly sites: readonly ICampSite[];
  readonly banner: ICampBanner;
}

/** Route progress overlay metadata displayed over the guide section photograph. */
export interface IGuideRouteTrack {
  readonly destinationLabel: string;
  readonly duration: string;
  readonly destinationName: string;
  readonly startLabel: string;
  readonly startName: string;
}

/** Domain contract for the trail guide section and route progress overlay. */
export interface IGuideModel {
  readonly id: string;
  readonly campIconSrc: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly description: string;
  readonly heroImageSrc: string;
  readonly heroImageAlt: string;
  readonly meterIconSrc: string;
  readonly routeTrack: IGuideRouteTrack;
}
