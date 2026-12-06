import site from '../data/site.json';

const c = site.calculator;

export type Estimate = {
  bill: number;
  units: number;
  kw: number;
  cost: number;
  subsidy: number;
  net: number;
  monthlySaving: number;
  paybackYears: number;
  emi: number;
  lifetimeSaving: number;
};

const roundHalf = (n: number) => Math.round(n * 2) / 2;

export function subsidyFor(kw: number): number {
  const s = c.subsidy;
  const amount = Math.min(kw, 2) * s.firstTwoKwPerKw + (kw > 2 ? Math.min(kw - 2, 1) * s.thirdKw : 0);
  return Math.min(amount, s.max);
}

export function pricePerKw(kw: number): number {
  return kw <= c.pricePerKw.homeSmall.maxKw ? c.pricePerKw.homeSmall.price : c.pricePerKw.homeLarge.price;
}

export function emiFor(principal: number): number {
  const r = c.loan.ratePercent / 100 / 12;
  const n = c.loan.years * 12;
  const loan = principal * (1 - c.loan.downPaymentPercent / 100);
  return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/** Home estimate from a monthly EB bill in rupees. */
export function homeEstimate(bill: number): Estimate {
  const tariff = c.tariffPerUnit.home;
  const units = bill / tariff;
  const monthlyPerKw = c.unitsPerKwPerDay * 30;
  const [minKw, maxKw] = c.homeKwRange;
  const kw = Math.min(maxKw, Math.max(minKw, roundHalf(units / monthlyPerKw)));
  const cost = Math.round(kw * pricePerKw(kw));
  const subsidy = subsidyFor(kw);
  const net = cost - subsidy;
  // Fixed charges and night-time use mean a bill never quite reaches zero: cap at 90%.
  const monthlySaving = Math.min(kw * monthlyPerKw, units * 0.9) * tariff;
  const paybackYears = net / (monthlySaving * 12);
  return {
    bill,
    units,
    kw,
    cost,
    subsidy,
    net,
    monthlySaving,
    paybackYears,
    emi: emiFor(net),
    lifetimeSaving: monthlySaving * 12 * c.lifetimeYears,
  };
}

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
/** Round to a friendly figure: nearest 100 under 1 lakh, nearest 1,000 above. */
export const inrRound = (n: number) => inr(n >= 100000 ? Math.round(n / 1000) * 1000 : Math.round(n / 100) * 100);
export const lakh = (n: number, unit = 'lakh') => '₹' + (n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 }) + ' ' + unit;
