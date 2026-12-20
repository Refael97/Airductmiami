/**
 * Shared data types for the Florida garage door site.
 *
 * Kept in one file so the per-region city files, the Spanish mirrors and
 * the page copy can import types without pulling in the data arrays
 * themselves, which would create import cycles.
 */

export interface FAQ {
  question: string;
  answer: string;
}

/**
 * A topic section with its own H2, rendered after a page's intro. Used where
 * Search Console shows a page ranked for questions its intro never heads up:
 * the heading carries the searched phrase and the first sentence answers it.
 * Optional on every type that has it, so pages without depth render as
 * before. Spanish entries carry their own; English depth is never shown on a
 * Spanish page.
 */
export interface DepthBlock {
  heading: string;
  paragraphs: string[];
  /** Bullet list after the paragraphs, for point by point answers. */
  list?: string[];
  /** Two column table after the list, for prices and limits. */
  table?: { head: [string, string]; rows: [string, string][] };
  /** A link to one service page, written as natural anchor text. */
  link?: { service: string; text: string };
}

/* ---------------------------------------------------------------------- */
/* Cities and regions                                                      */
/* ---------------------------------------------------------------------- */

export interface City {
  slug: string;
  name: string;
  /** Region slug from data/regions.ts */
  region: string;
  county: string;
  /** 1 is highest lead potential. Drives ordering on the hub page. */
  tier: number;
  metaTitle: string;
  metaDescription: string;
  /** Answer-first, quotable, and specific to this place. */
  answer: string;
  /** Two paragraphs of genuinely local context. */
  intro: string[];
  /** What is distinctive about the doors here. */
  localNotes: string[];
  /** Slugs of nearby cities, for internal linking. */
  nearby: string[];
  faq: FAQ[];
  /** Headed sections after the intro, for queries the intro cannot carry. */
  depth?: DepthBlock[];
}

/** Spanish content for one city, keyed by the same slug as cities.ts. */
export interface CityEs {
  /** Only when the Spanish form differs, e.g. "Miami" stays "Miami". */
  name?: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  localNotes: string[];
  faq: FAQ[];
  depth?: DepthBlock[];
}

export interface Region {
  slug: string;
  name: string;
  /** How the region is named in running copy, e.g. "in Tampa Bay". */
  inPhrase: string;
  /** Counties covered, human readable. */
  county: string;
  /** True for Miami-Dade and Broward, the High Velocity Hurricane Zone. */
  hvhz: boolean;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  /** What is distinctive about the doors here. Feeds city pages too. */
  doorProfile: string[];
  faq: FAQ[];
  order: number;
}

export interface RegionEs {
  name: string;
  inPhrase: string;
  county: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  doorProfile: string[];
  faq: FAQ[];
}

/* ---------------------------------------------------------------------- */
/* Services                                                                */
/* ---------------------------------------------------------------------- */

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  /**
   * Published starting price. Displayed as "From $priceLow" everywhere, with
   * priceHigh giving the typical upper end on the service page itself.
   * Never shown without the starting-price disclaimer.
   */
  priceLow: number;
  priceHigh: number;
  priceNote: string;
  /** What can push this job above the starting price. Shown on the page. */
  priceFactors: string[];
  /** True for the services that drive the emergency cluster. */
  emergency: boolean;
  /** True for the hurricane cluster services, grouped on the hub. */
  hurricane: boolean;
  answer: string;
  intro: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
  related: string[];
  /** Headed sections after the intro, for queries the intro cannot carry. */
  depth?: DepthBlock[];
}

export interface ServiceEs {
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  priceNote: string;
  priceFactors: string[];
  answer: string;
  intro: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
  depth?: DepthBlock[];
}

/* ---------------------------------------------------------------------- */
/* Door model catalogue                                                    */
/* ---------------------------------------------------------------------- */

/**
 * A door you can actually order, as a page.
 *
 * Deliberately a CONFIGURATION rather than a manufacturer SKU. Two reasons,
 * both from research/fl-garage/CATALOGUE.md. First, naming a specific model
 * we cannot source is worse than naming none, and product lines are renamed
 * and discontinued constantly. Second, and more useful: the decision a
 * Florida buyer is actually making is not "Clopay 4050 or Amarr 3000", it is
 * "what rating do I need at my address, insulated or not, and what will it
 * cost". MARKET.md found nobody in Florida answers that plainly, so the
 * catalogue is organised around it.
 *
 * `windRated` and `impactRated` are the two columns that matter here and the
 * reason this catalogue exists at all. Neither is ever stated as a specific
 * design pressure or a specific NOA number: those depend on the size, the
 * configuration and the opening, they go on the permit, and inventing one
 * would be a code compliance claim we cannot stand behind.
 */
export interface DoorModel {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  /** Installed, for a standard door of this configuration. */
  priceLow: number;
  priceHigh: number;
  /** Steel, aluminium and glass, composite overlay, fiberglass, wood, vinyl. */
  construction: string;
  /** Rated for wind pressure. Nearly everything sold new in Florida is. */
  windRated: boolean;
  /** Also rated for impact, which is what HVHZ generally requires unglazed. */
  impactRated: boolean;
  /** Whether this configuration is normally specified inside the HVHZ. */
  hvhz: 'yes' | 'available' | 'no';
  /** Insulation, as a plain description. No invented R-values. */
  insulation: string;
  answer: string;
  intro: string[];
  /** Who this door is the right answer for. */
  bestFor: string[];
  /** Honest reasons to choose something else. */
  tradeoffs: string[];
  /** Slug of the buyer's guide material page this pairs with, if any. */
  material?: string;
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
  related: string[];
}

export interface DoorModelEs {
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  construction: string;
  insulation: string;
  answer: string;
  intro: string[];
  bestFor: string[];
  tradeoffs: string[];
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
}

/* ---------------------------------------------------------------------- */
/* Parts catalogue                                                         */
/* ---------------------------------------------------------------------- */

/**
 * One replaceable part of a garage door, as a page.
 *
 * This is deliberately NOT a product. There is no cart, no stock, no
 * part-only price and no `Product` schema, because we do not sell parts: a
 * partner technician arrives with the part and fits it. See
 * research/fl-garage/CATALOGUE.md section 3 for why the shop shape was
 * rejected, and section 5a for what these pages are instead.
 *
 * The organising idea is the symptom, not the SKU. The visitor worth having
 * is the one whose door just failed and who does not know what the part is
 * called. `symptoms` is therefore the field that earns the traffic and
 * `answer` is the field that keeps it.
 */
export interface Part {
  slug: string;
  name: string;
  /** Short label for cards, breadcrumbs and the hub grid. */
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  /** Slug of the service in services.ts whose published price covers this. */
  service: string;
  /** Direct answer, one paragraph, for the answer box and featured snippets. */
  answer: string;
  /** What the part does and where it sits, in plain language. */
  intro: string[];
  /** How a homeowner recognises this part has failed. The searchable field. */
  symptoms: string[];
  /** Why it fails here specifically: heat, salt, humidity, cycles. */
  whyItFails: string[];
  /**
   * Honest DIY position. `safe` means a homeowner can reasonably do it,
   * `no` means it is genuinely dangerous, and `depends` needs the note.
   */
  diy: 'safe' | 'depends' | 'no';
  diyNote: string;
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
  /** Other part slugs that commonly fail with, or get mistaken for, this. */
  related: string[];
}

export interface PartEs {
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  symptoms: string[];
  whyItFails: string[];
  diyNote: string;
  quickFacts: { label: string; value: string }[];
  faq: FAQ[];
}

/* ---------------------------------------------------------------------- */
/* Buyer's guide                                                           */
/* ---------------------------------------------------------------------- */

export interface DoorMaterial {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  priceLow: number;
  priceHigh: number;
  answer: string;
  intro: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  facts: { label: string; value: string }[];
  faq: FAQ[];
}

export interface OpenerType {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  priceLow: number;
  priceHigh: number;
  noise: string;
  answer: string;
  intro: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  facts: { label: string; value: string }[];
  faq: FAQ[];
}

/**
 * A manufacturer's model series, rendered as one comparison table on the
 * brand page.
 *
 * This exists because a real fraction of brand traffic searches the series
 * number rather than the brand: "amarr 2400 north palm fl" is somebody
 * sourcing a specific door, not somebody browsing. A page that names the
 * brand and never names the series cannot answer that search, so the
 * numbers have to be on the page, and they have to be the manufacturer's
 * own numbers rather than ours. `source` says where they came from and
 * when, because spec charts change and a stale figure here is worse than
 * no figure at all.
 */
export interface BrandSeries {
  title: string;
  intro: string[];
  /** Column headings, one per series. */
  columns: string[];
  /** One row per specification, with one value per column. */
  rows: { label: string; values: string[] }[];
  source: string;
}

export interface Brand {
  slug: string;
  name: string;
  kind: 'opener' | 'door';
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  common: string[];
  series?: BrandSeries;
  faq: FAQ[];
}

/** Spanish content for a material or opener type, keyed by slug. */
export interface ProductEs {
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  /** Opener types only. */
  noise?: string;
  answer: string;
  intro: string[];
  pros: string[];
  cons: string[];
  bestFor: string;
  facts: { label: string; value: string }[];
  faq: FAQ[];
}

export interface BrandEs {
  metaTitle: string;
  metaDescription: string;
  answer: string;
  intro: string[];
  common: string[];
  series?: BrandSeries;
  faq: FAQ[];
}

/* ---------------------------------------------------------------------- */
/* Page copy: the hand written parts of the core pages, per language       */
/* ---------------------------------------------------------------------- */

export interface FaqGroup {
  title: string;
  items: FAQ[];
}

export interface AddOn {
  name: string;
  price: string;
  note: string;
}

export interface Promise {
  icon: string;
  title: string;
  text: string;
}

export interface PageCopy {
  home: {
    metaTitle: string;
    metaDescription: string;
    /** The H1 is two lines; the second is highlighted. */
    h1Line1: string;
    h1Line2: string;
    lead: string;
    panelTitle: string;
    panelSub: string;
    /** The storm band replaces New York's emergency band. */
    stormHeading: string;
    stormText: string;
    stormCta: string;
    doorsHeading: string;
    doorsLead: string;
    /** Three door type cards: heading, text, link (region or service slug path). */
    doorCards: { title: string; text: string; href: string; img: string; alt: string }[];
    faultsHeading: string;
    faultsLead: string;
    whyEyebrow: string;
    whyHeading: string;
    whyParagraphs: string[];
    faq: FAQ[];
  };
  prices: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answer: string;
    addOns: AddOn[];
    /**
     * Local cost section: what repair, replacement and installation cost in
     * one market, from the published prices only, and what moves the number
     * there. Optional so a locale can leave it out.
     */
    local?: {
      heading: string;
      intro: string;
      blocks: { heading: string; paragraphs?: string[]; list?: string[] }[];
    };
    faq: FAQ[];
  };
  servicesHub: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answer: string;
    faq: FAQ[];
  };
  areasHub: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answer: string;
    faq: FAQ[];
  };
  buyersGuide: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answer: string;
    faq: FAQ[];
  };
  blogHub: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
  };
  faqPage: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    groups: FaqGroup[];
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    answer: string;
    /** Sections of heading plus paragraphs. */
    sections: { heading: string; paragraphs: string[] }[];
    promises: Promise[];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    lead: string;
    symptoms: string[];
    urgency: string[];
    /** Preferred part of the day. A preference, never a booked slot. */
    windows: string[];
    faq: FAQ[];
  };
}
