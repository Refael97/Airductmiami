/**
 * New Year promotion, one switch for the whole site.
 *
 * While it runs: a festive strip above the header, snow falling inside every
 * call button, a mobile call bar, and "New Year
 * special" where the popup has a badge. The offers are the ones the site
 * already makes; nothing new is promised.
 *
 * The end date is checked twice: at build time, so a build after it ships
 * the normal site, and in the browser, so a page built before it still
 * switches itself off on the day without a redeploy.
 */
export const NEW_YEAR = {
  /** First day the promotion is off (local Florida date). */
  until: '2027-01-16',
};

export const newYearActive = (now: Date = new Date()) =>
  now < new Date(`${NEW_YEAR.until}T00:00:00-05:00`);

/**
 * Whether the festive copy says the phone is answered 24/7. On since
 * 20 Dec 2026: the owner confirmed (813) 300-1379 is picked up at any hour.
 * The FAQ answers about hours were updated the same day; technician visit
 * hours are unchanged and still listed in business.ts.
 */
export const ANSWERED_24_7 = true;
