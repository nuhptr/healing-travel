/** Single top-level navigation destination rendered in the site header and drawer. */
export interface INavigationLink {
  readonly key: string;
  readonly label: string;
  readonly href: string;
}

/** Domain contract for the site navigation bar and mobile menu drawer. */
export interface INavigationModel {
  readonly brandLogoSrc: string;
  readonly brandName: string;
  readonly links: readonly INavigationLink[];
  readonly loginLabel: string;
}

/** Single hyperlinked item rendered inside a footer navigation column. */
export interface IFooterLinkItem {
  readonly label: string;
  readonly href: string;
}

/** Grouped column of related footer navigation links. */
export interface IFooterLinkColumn {
  readonly title: string;
  readonly links: readonly IFooterLinkItem[];
}

/** Contact channel entry displayed in the footer contact column. */
export interface IContactItem {
  readonly label: string;
  readonly value: string;
  readonly href: string;
}

/** External social media profile link with its corresponding icon asset. */
export interface ISocialLink {
  readonly name: string;
  readonly iconSrc: string;
  readonly href: string;
}

/** Domain contract for the global site footer, columns, contacts, and social links. */
export interface IFooterModel {
  readonly brandLogoSrc: string;
  readonly brandName: string;
  readonly columns: readonly IFooterLinkColumn[];
  readonly contact: {
    readonly title: string;
    readonly items: readonly IContactItem[];
  };
  readonly socials: {
    readonly title: string;
    readonly links: readonly ISocialLink[];
  };
  readonly copyright: string;
}
