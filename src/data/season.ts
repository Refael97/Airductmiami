/**
 * New Year promotion, one switch for the whole site.
 *
 * While it runs: a festive strip above the header, snow falling inside every
 * call button, a mobile call bar instead of the quote bar, and "New Year
 * special" as the popup badge. The discounts themselves are the ones the
 * popup already offers ($50 ducts, $25 dryer vents, $100 mold, $40 sliders);
 * nothing new is promised.
 *
 * "Answered 24/7" is about the phone line, which the booking assistant picks
 * up at any hour. It is not a claim about technician hours, which stay as
 * listed in business.ts and the schema.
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
