/**
 * Pricing logic — pure functions, no I/O, fully unit-testable.
 *
 * Default hourly rate is $35, the freelancer's Upwork rate.
 * The rate is configurable per project; nothing here is hard-coded
 * to a single client or currency beyond USD.
 */

export const DEFAULT_HOURLY_RATE_USD = 35;

/** Billable hours assumed per working day when shifting a delivery date. */
export const HOURS_PER_WORK_DAY = 6;

/** Default estimate for one additional website page (design + build). */
export const HOURS_PER_EXTRA_PAGE = 4;

/** Default estimate for a membership / accounts system. */
export const HOURS_MEMBERSHIP_SYSTEM = 16;

export interface PriceBreakdown {
  extraHours: number;
  hourlyRate: number;
  suggestedPrice: number;
  currency: "USD";
}

/** Quote = billable extra hours x hourly rate. Items that need a contract
 *  review carry 0 priced hours and are excluded from the quote. */
export function calculateQuote(
  billableHours: number,
  hourlyRate: number = DEFAULT_HOURLY_RATE_USD,
): PriceBreakdown {
  const hours = Math.max(0, billableHours);
  const rate = Math.max(0, hourlyRate);
  return {
    extraHours: hours,
    hourlyRate: rate,
    suggestedPrice: Math.round(hours * rate * 100) / 100,
    currency: "USD",
  };
}

/** Shift a delivery date by the extra work, counting working days only
 *  (Mon–Fri). `dateIso` is yyyy-mm-dd. Returns yyyy-mm-dd. */
export function shiftDeliveryDate(dateIso: string, extraHours: number): string {
  const extraDays = Math.ceil(Math.max(0, extraHours) / HOURS_PER_WORK_DAY);
  const d = new Date(`${dateIso}T00:00:00Z`);
  let remaining = extraDays;
  while (remaining > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) remaining -= 1;
  }
  return d.toISOString().slice(0, 10);
}

export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
