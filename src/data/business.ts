/**
 * Single source of truth for business / NAP (Name, Address, Phone) data.
 *
 * ⚠️ PLACEHOLDERS, replace every value marked `TODO` with the real business
 * details before launch. These values feed the header, footer, contact page,
 * and, critically, the LocalBusiness structured data that Google and AI
 * engines read. Consistent NAP across the whole site is a core local-SEO
 * ranking signal, so keep this file authoritative.
 */

export interface BusinessInfo {
  /**
   * Network identity. Every site in the network sets these, and every lead
   * carries them, so one shared pipeline and one AI agent can serve many
   * brands, verticals, and regions without per-site logic.
   * See docs/LEAD-PIPELINE.md.
   */
  siteId: string; // stable slug, e.g. 'fl-airduct'
  vertical: string; // e.g. 'air-duct-cleaning', 'garage-door-repair'
  serviceArea: string; // human-readable, e.g. 'Florida'
  timezone: string; // IANA, drives call-back hours, e.g. 'America/New_York'
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  phone: string; // human-readable, e.g. "(305) 555-0100"
  phoneHref: string; // tel: format, e.g. "+13055550100"
  email: string;
  address: {
    street: string;
    city: string;
    region: string; // "FL"
    postalCode: string;
    country: string; // "US"
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  hours: {
    days: string;
    opens: string; // 24h "HH:MM"
    closes: string;
  }[];
  priceRange: string;
  foundingYear: number;
  ratingValue: number;
  reviewCount: number;
  social: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    yelp?: string;
    google?: string;
  };
}

export const business: BusinessInfo = {
  siteId: 'fl-airduct',
  vertical: 'air-duct-cleaning',
  serviceArea: 'Florida',
  timezone: 'America/New_York',
  name: 'Florida Breeze Air Duct',
  legalName: 'ADRT GROUP LTD', // the company that operates Florida Breeze (also the Twilio A2P brand)
  tagline: "Florida's Trusted Air Duct & Dryer Vent Cleaning Experts",
  description:
    'Florida Breeze Air Duct provides professional air duct cleaning, dryer vent cleaning, and indoor air quality services across Florida. NADCA-standard equipment, insured technicians, and same-week appointments statewide.',
  phone: '(786) 788-0118',
  phoneHref: '+17867880118',
  email: 'info@floridabreezeairduct.com', // TODO: confirm inbox exists
  address: {
    street: '123 Biscayne Blvd, Suite 100', // TODO
    city: 'Miami',
    region: 'FL',
    postalCode: '33131', // TODO
    country: 'US',
  },
  geo: {
    latitude: 25.7617, // Miami, TODO: real coordinates
    longitude: -80.1918,
  },
  hours: [
    { days: 'Monday to Friday', opens: '08:00', closes: '19:00' },
    { days: 'Saturday', opens: '09:00', closes: '17:00' },
    { days: 'Sunday', opens: '10:00', closes: '16:00' },
  ],
  priceRange: '$$',
  foundingYear: 2012, // TODO: confirm. Rendered as "Since 2012" on /about and /es/nosotros, and as foundingDate in schema.
  /* Zeroed on 4 Aug 2026. The previous 4.9 / 487 were placeholders from the
     initial build and were being rendered as real figures on the home and
     about pages in both languages. The site's first Search Console
     impression was recorded in July 2026, so the numbers were not
     survivable. No rating is published until real reviews exist.
     See docs/TRUST-AND-CLAIMS.md. */
  ratingValue: 0,
  reviewCount: 0,
  /* Only profiles that actually exist. These are emitted as sameAs in the
     LocalBusiness schema, which tells search engines "this entity is also
     that entity", so a placeholder here claimed the business was the same
     thing as facebook.com and yelp.com on all 230 pages. Add a platform the
     day the profile is real, not before. */
  social: {
    facebook: 'https://www.facebook.com/FloridaBreezeAirDuctservices',
  },
};

/** Days the business is open, in schema.org DayOfWeek format, per hours block. */
export const openingHoursSpec = [
  {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '19:00',
  },
  { days: ['Saturday'], opens: '09:00', closes: '17:00' },
  { days: ['Sunday'], opens: '10:00', closes: '16:00' },
];
