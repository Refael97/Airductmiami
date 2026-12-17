/**
 * Title and description builders for the pages that live or die on click
 * through rate.
 *
 * Written against the Search Console export of 16 August 2026, which showed
 * 2,759 impressions and 18 clicks over seven days, a rate of 0.65 percent.
 * The rankings were not the problem. Bradenton sat at position 19 with 183
 * impressions and no clicks, Kendall at 24 with 52, and a query for
 * "hollywood" ranked first with none. Pages were being shown and passed over.
 *
 * Three things were wrong with what Google was displaying.
 *
 * Descriptions ran 172 to 184 characters. Google truncates around 155, so
 * the closing hook was cut off every time and nobody ever read it.
 *
 * Every city said the same sentence. "Professional air duct and dryer vent
 * cleaning in X, Y County. Licensed, insured, NADCA-standard technicians."
 * That is the sentence every competitor writes, so it gives a searcher no
 * reason to choose this result over the four above it.
 *
 * And no price appeared anywhere, even though the site publishes them in the
 * FAQ on every one of these pages. In a trade where the whole first page
 * says "call for a free quote", a number is the strongest differentiator
 * available, and it is the one thing a competitor cannot copy without
 * committing to it.
 */

import { business } from '../data/business';

/** Published Florida pricing. Single source, so a change lands everywhere. */
export const PRICES = {
  ductLow: 300,
  ductHigh: 600,
  ventLow: 100,
  ventHigh: 200,
} as const;

/** Roughly what Google renders before truncating. */
export const LIMITS = { title: 60, description: 155 } as const;

/** The first candidate that fits the limit whole, else the last one, fitted. */
export function firstFit(candidates: string[], limit: number = LIMITS.title): string {
  return candidates.find((c) => c.length <= limit) ?? fit(candidates[candidates.length - 1], limit);
}

/**
 * Trims to a limit on a word boundary. Nothing here should ever hit this in
 * normal use; it exists so a long city name cannot silently ship a title
 * that Google cuts mid word.
 */
export function fit(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const at = cut.lastIndexOf(' ');
  return (at > limit * 0.6 ? cut.slice(0, at) : cut).trimEnd();
}

export interface CityMetaInput {
  name: string;
  county: string;
  /**
   * The city has its own dryer vent page. Its air duct page then leaves dryer
   * vents out of the description, so the two stop splitting the dryer
   * searches: on 22 October Delray Beach's dryer queries showed the city
   * page at 38.8 against its own dryer page at 19.3, Boynton Beach 28.1
   * against 19.2, Boca Raton 43.1 against 20.2. Not applied to DRYER_LED
   * cities, which deliberately lead with dryer vents.
   */
  hasDryerPage?: boolean;
}

/**
 * City page meta, English.
 *
 * The title leads with the service and the place, then the price. The brand
 * is dropped: Google appends the site name itself, and those characters buy
 * more as a number than as a repeat of the domain.
 *
 * "Dryer vents from $100" is in the description rather than the title
 * because the dryer vent queries are a real cluster in their own right,
 * 90 impressions on "dryer vent cleaning deerfield" alone, but the duct
 * phrase is what most searches lead with.
 *
 * "AC vent" was added to the description on 13 September 2026. Search
 * Console had the city pages being shown for "ac vent cleaning deerfield
 * beach fl" at position 9.2, sixty seven times, with no clicks, and for
 * "ac duct cleaning" plus a city across Bradenton, Hollywood, Pembroke
 * Pines, Boca Raton, Sarasota and Clearwater. Those pages contained the
 * strings "AC vent", "AC duct" and "air conditioner" exactly zero times.
 *
 * The Spanish pages are the control group and they settle the argument.
 * They do carry the phrase, because "ductos de aire acondicionado" is
 * simply how it is said, and the one query that converts best on the whole
 * site is "limpieza de ductos de aire acondicionado cerca de mi": position
 * 3.8 and a 15 percent click through rate. Same business, same service,
 * same country. The difference is the vocabulary on the page.
 *
 * It goes in the description and not the title on purpose. On Deerfield the
 * duct phrasing is worth roughly 615 impressions a month against 67 for the
 * AC phrasing, and the title has room for one lead term, not two.
 */
/**
 * Per city title overrides, for a page whose ranking is already won and whose
 * snippet is what is losing the click.
 *
 * Fort Myers, from the export of 30 September 2026: "duct cleaning fort
 * myers" at an average position of 1.3, 442 impressions, no clicks, and the
 * page as a whole at 755 impressions and position 6.2 with none. A position
 * that high with nothing taken is either an AI Overview citation or a title
 * that does not read as the answer. This leads with the searcher's exact
 * words and puts the range, not just the floor, in the title, because "from
 * $300" beside four competitors saying the same thing is not a reason to
 * choose. Only the English page; the Spanish one is not the one being shown.
 */
/*
 * St. Petersburg, from the 28 days to 5 October 2026: this page is the one
 * Google shows to St. Petersburg phones for the generic "services" phrasing,
 * "air duct cleaning services", "air and duct cleaning services", "home air
 * duct cleaning services", "air duct cleaning service" and the rest, about
 * 1,600 mobile impressions at positions 28 to 51 against roughly 40 for the
 * plain city query. The searchers are local; the page's title just never
 * used their word. It fits in 60 characters with the price kept.
 *
 * Fort Myers is left as it is but no longer for the reason written above it:
 * the same query in the same window was 1,973 impressions, all desktop, in
 * bursts of 100 to 250 a day at position 1 with no clicks, which is a rank
 * tracker polling the result, not people passing it over.
 */
const CITY_TITLE: Record<string, string> = {
  /* 15 Nov 2026: "air duct cleaning fort myers" 311 impressions at 13.5 and the
     title said only "Duct Cleaning". The full phrase still contains the old one. */
  /* "ac vent cleaning deerfield beach fl" 339 impressions at 9.7, not in the
     title or H1 (owner's export, 15 Nov). Dryer vent stays first: it is the
     page's converting service. */
  'Deerfield Beach': `Dryer Vent, AC Vent & Duct Cleaning in Deerfield Beach, FL`,
  'Fort Myers': `Air Duct Cleaning Fort Myers, FL | $${PRICES.ductLow} to $${PRICES.ductHigh}`,
  'St. Petersburg': `Air Duct Cleaning Services in St. Petersburg, FL | From $${PRICES.ductLow}`,
};

/*
 * Cities whose air duct page Google mostly shows to dryer vent searchers.
 *
 * Over the 28 days to 16 October 2026, on phones, these pages sat in the top
 * twelve for "dryer vent cleaning near me", "dryer duct cleaning near me" and
 * "dryer vent cleaning service near me" (Greenacres 211 such impressions,
 * Lake Worth 254, Bonita Springs 447 across both services, Coconut Creek 80,
 * Lehigh Acres 62) and took no clicks, under a title that says only "Air
 * Duct Cleaning". Deerfield Beach is here for the same reason at a lower
 * position: about 550 dryer vent impressions a month land on its city page
 * rather than its dryer page, against roughly 200 for the duct phrasing.
 *
 * The title names both services, dryer first, and keeps the $100 floor only
 * where the whole thing still fits in 60 characters; a cut-off "| From"
 * reads worse than no price.
 */
const DRYER_LED = new Set([
  'Greenacres', 'Lake Worth Beach', 'Coconut Creek', 'Lehigh Acres', 'Bonita Springs', 'Deerfield Beach',
]);

function dryerLedTitle(name: string): string {
  const base = `Dryer Vent & Air Duct Cleaning in ${name}, FL`;
  const priced = `${base} | From $${PRICES.ventLow}`;
  return priced.length <= LIMITS.title ? priced : base;
}

/*
 * 17 December 2026, click-through test. On phones, over the 28 days to
 * 14 December, these city pages sat at positions 5 to 14 on hundreds of
 * impressions each with no clicks at all (Bradenton 1,178 at 9.4, West Palm
 * Beach 921 at 13.8, Hollywood 581 at 9.5, Coral Gables 118 at 5.0). The
 * other English city pages keep the old title and description as the
 * control. The test copy adds what a searcher choosing between results
 * wants to know: the range, that the visit is this week, and the number.
 * "Same-week" is already the site's own claim (popup trust line, business
 * description).
 */
const CTR_TEST = new Set([
  'Bradenton', 'West Palm Beach', 'Boynton Beach', 'Hollywood', 'Delray Beach', 'Sarasota',
  'Coral Springs', 'Palm Beach Gardens', 'Fort Lauderdale', 'Miami', 'Pompano Beach', 'Sanford',
  'Pembroke Pines', 'Lakeland', 'Coral Gables', 'Sunrise', 'Wellington',
]);

export function cityMeta({ name, county, hasDryerPage = false }: CityMetaInput) {
  const dryerElsewhere = hasDryerPage && !DRYER_LED.has(name);
  if (CTR_TEST.has(name) && !CITY_TITLE[name] && !DRYER_LED.has(name)) {
    return {
      title: firstFit([
        `Air Duct Cleaning ${name}, FL | Same Week, From $${PRICES.ductLow}`,
        `Air Duct Cleaning ${name} | Same Week, From $${PRICES.ductLow}`,
        `Air Duct Cleaning in ${name}, FL | From $${PRICES.ductLow}`,
      ]),
      description: fit(
        `Air duct and AC vent cleaning in ${name}: $${PRICES.ductLow} to $${PRICES.ductHigh} per system, ` +
          `same-week visits, price confirmed before booking. Call ${business.phone}.`,
        LIMITS.description,
      ),
    };
  }
  const title = fit(
    CITY_TITLE[name] ??
      (DRYER_LED.has(name) ? dryerLedTitle(name) : `Air Duct Cleaning in ${name}, FL | From $${PRICES.ductLow}`),
    LIMITS.title,
  );
  const description = fit(
    dryerElsewhere
      ? `Air duct and AC vent cleaning in ${name}, ${county} from $${PRICES.ductLow}, NADCA source removal. ` +
          `You get the price before we book, not after.`
      : `Air duct and AC vent cleaning in ${name}, ${county} from $${PRICES.ductLow}. ` +
          `Dryer vents from $${PRICES.ventLow}. You get the price before we book, not after.`,
    LIMITS.description,
  );
  return { title, description };
}

/** City page meta, Spanish. Written for the language, not translated. */
export function cityMetaEs({ name, county }: CityMetaInput) {
  /* 15 November 2026, from the owner's Search Console export: the two best
     converting queries on the whole site are "limpieza de ductos de aire
     acondicionado cerca de mi" (6 clicks) and "... precio" (4 clicks), and
     "aire acondicionado" was in the description but not in the title. The
     full phrase leads; the price stays in the description when it does not fit.
     14 December 2026: reverted. 27 days each side, the Spanish city pages went
     23 / 1,346 / 9.7 to 12 / 1,232 / 13.4, and "limpieza de ductos de aire
     acondicionado" fell from 7.1 to 18.9. The price-first title is back. */
  const title = fit(`Limpieza de Ductos en ${name}, FL | Desde $${PRICES.ductLow}`, LIMITS.title);
  const description = fit(
    `Limpieza de ductos de aire acondicionado en ${name}: precio desde $${PRICES.ductLow}, ventila de secadora desde $${PRICES.ventLow}. ` +
      `Precio antes de agendar. Norma NADCA.`,
    LIMITS.description,
  );
  return { title, description };
}

/** Region page meta. Same logic, wider area. */
export function regionMeta(name: string) {
  return {
    title: fit(`Air Duct Cleaning in ${name} | From $${PRICES.ductLow}`, LIMITS.title),
    description: fit(
      `Air duct cleaning across ${name} from $${PRICES.ductLow}, dryer vents from $${PRICES.ventLow}. ` +
        `Upfront price before we book. Insured, NADCA standards.`,
      LIMITS.description,
    ),
  };
}

export function regionMetaEs(name: string) {
  return {
    title: fit(`Limpieza de Ductos en ${name} | Desde $${PRICES.ductLow}`, LIMITS.title),
    description: fit(
      `Limpieza de ductos en ${name} desde $${PRICES.ductLow} y ventila de secadora desde $${PRICES.ventLow}. ` +
        `Precio antes de agendar. Asegurados, norma NADCA.`,
      LIMITS.description,
    ),
  };
}

/**
 * Dryer vent city page meta.
 *
 * Built for a cluster the site was showing up for and losing. In Deerfield
 * Beach alone, "dryer vent cleaning deerfield" carried 318 impressions at
 * position 48.3 and "deerfield dryer vent cleaning" 170 at 50.8, against an
 * air duct cleaning page that mentions dryer vents in passing. The title
 * leads with the exact phrase people type, then the price, because in this
 * cluster the competing results are almost all "call for a free estimate".
 *
 * "$100" rather than "$100 to $200" in the title: the range costs eleven
 * characters and buys nothing at a glance, and the full range is in the
 * description and on the page itself.
 */
export function dryerVentCityMeta({ name, county }: CityMetaInput) {
  /* "dryer duct cleaning boynton beach" 195 impressions, "... delray beach"
     150: half the searchers say duct, not vent (owner's export, 15 Nov). */
  const title = firstFit([
    `Dryer Vent & Duct Cleaning in ${name}, FL | From $${PRICES.ventLow}`,
    `Dryer Vent & Duct Cleaning in ${name}, FL`,
    `Dryer Vent Cleaning in ${name}, FL | From $${PRICES.ventLow}`,
  ]);
  const description = fit(
    `Dryer vent cleaning in ${name}, ${county} from $${PRICES.ventLow}; repair and new dryer duct ` +
      `installation $200 to $600. Price before we book.`,
    LIMITS.description,
  );
  return { title, description };
}

/**
 * Air duct repair city page meta.
 *
 * Built for a cluster that had no page at all. Roughly 450 impressions a
 * month of city plus repair queries, led by "ductwork repair bradenton" at
 * 113 impressions and position 32.1 and "duct services and repair in
 * deerfield beach" at 79. The nearest thing the site offered was a statewide
 * repair service page, which is why the ranked position for every one of
 * them sat in the thirties and eighties.
 *
 * The title leads with repair rather than cleaning because the two are
 * different purchases, and a searcher whose duct has come apart is not
 * shopping for a cleaning. No price in the title: repair genuinely varies
 * from a few hundred to a full replacement, and a "from" figure on this one
 * would be the bait pricing the site argues against everywhere else.
 */
export function ductRepairCityMeta({ name, county }: CityMetaInput) {
  /* "ductwork repair bradenton" 224 impressions, "ductwork repair sarasota"
     138 at 9.7, "air duct sealing deerfield beach fl" 125 (owner's export,
     15 Nov): the page never said ductwork. */
  const title = firstFit([
    `Air Duct & Ductwork Repair in ${name}, FL | Duct Sealing`,
    `Air Duct & Ductwork Repair in ${name}, FL`,
    `Air Duct Repair in ${name}, FL | Leaks and Sealing`,
  ]);
  const description = fit(
    `Duct repair and sealing in ${name}, ${county}. We find the failures, show you them, ` +
      `and quote repair alongside replacement. Airflow tested before and after.`,
    LIMITS.description,
  );
  return { title, description };
}

/**
 * Dryer vent and duct repair city meta, Spanish.
 *
 * Written for the language rather than translated, on the same rule as
 * cityMetaEs. Two words earn their place: "ventila" is what a Florida
 * Spanish speaker calls a dryer vent, not "conducto de secadora", and
 * "ductos" beats the more formal "conductos" in this market, which the
 * query data bears out.
 */
export function dryerVentCityMetaEs({ name }: CityMetaInput) {
  /* Deliberately shorter than the English twin. "Limpieza de Ventila de
     Secadora en Fort Myers, FL | Desde $100" overruns the title limit and
     fit() truncates it to a dangling "| Desde", which is worse in a result
     than the shorter phrase. Spanish is simply a longer language and the
     budget has to be spent differently. */
  const title = fit(`Ventila de Secadora en ${name}, FL | Desde $${PRICES.ventLow}`, LIMITS.title);
  const description = fit(
    `Limpieza de ventila de secadora en ${name} desde $${PRICES.ventLow}. ` +
      `Una ventila tapada causa incendios y duplica el tiempo de secado. Precio antes de agendar.`,
    LIMITS.description,
  );
  return { title, description };
}

/** Duct repair city page meta, Spanish. No price, for the reason above. */
export function ductRepairCityMetaEs({ name }: CityMetaInput) {
  const title = fit(`Reparación de Ductos en ${name}, FL | Fugas y Sellado`, LIMITS.title);
  const description = fit(
    `Reparación y sellado de ductos en ${name}. Encontramos las fallas, se las mostramos, ` +
      `y le cotizamos reparar junto a reemplazar. Medimos el flujo antes y después.`,
    LIMITS.description,
  );
  return { title, description };
}
