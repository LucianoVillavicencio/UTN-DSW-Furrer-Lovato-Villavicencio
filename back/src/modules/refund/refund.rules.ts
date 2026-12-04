import { round2 } from '../../common/money';

export const REFUND_ROUNDS_UP = true;



export function monthsUsed(
  startDate: Date | string,
  today: Date | string,
  numDays: number,
): number {
  const start = toDateOnly(startDate);
  const current = toDateOnly(today);

  const [startYear, startMonth, startDay] = start.split('-').map(Number);
  const [curYear, curMonth, curDay] = current.split('-').map(Number);

  // Local (not UTC) midnight for both dates, same reasoning as
  // subscription.rules.ts: avoids a day shifting across a timezone boundary.
  const startJs = new Date(startYear, startMonth - 1, startDay);
  const curJs = new Date(curYear, curMonth - 1, curDay);

  const msPerDay = 24 * 60 * 60 * 1000;
  const daysElapsed = Math.round(
    (curJs.getTime() - startJs.getTime()) / msPerDay,
  );

  if (daysElapsed <= 0) return 0;
  return Math.floor(daysElapsed / numDays);
}




function toDateOnly(date: Date | string): string {
  if (date instanceof Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return String(date).slice(0, 10);
}

export interface RefundAmountInput {
  totalPaid: number;
  monthsUsed: number;
  regularMonthlyPrice: number;
}

export function refundAmount({
  totalPaid,
  monthsUsed,
  regularMonthlyPrice,
}: RefundAmountInput): number {
  return Math.max(0, round2(totalPaid - monthsUsed * regularMonthlyPrice));
}
