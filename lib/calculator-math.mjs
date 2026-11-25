// Pure browser-side calculations. Empty/non-finite values never become a made-up default.
const inRange = (n, min, max) => typeof n === 'number' && Number.isFinite(n) && n >= min && n <= max;
export const numericInput = value => (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) ? NaN : Number(value);

export function monthlyPayment(principal, annualRate, months) {
  if (!inRange(principal, 0, 1e10) || !inRange(annualRate, 0, 100) || !Number.isInteger(months) || months < 1 || months > 1200) return null;
  if (principal === 0) return 0;
  if (annualRate === 0) return principal / months;
  const r = annualRate / 1200;
  return principal * r / (1 - Math.pow(1 + r, -months));
}

export function homeComparison({ homePrice, downPayment, interestRate, tenure, currentRent,
  registryRate = 1, stampRate = 7, maintenance = 3000, appreciation = 6, rentGrowth = 5, investmentRate = 8 }) {
  if (!inRange(homePrice, 1, 1e10) || !inRange(downPayment, 0, homePrice) || !inRange(interestRate, 0, 100)
    || !Number.isInteger(tenure) || !inRange(tenure, 1, 50) || !inRange(currentRent, 0, 1e8)
    || !inRange(registryRate, 0, 30) || !inRange(stampRate, 0, 30) || !inRange(maintenance, 0, 1e8)
    || !inRange(appreciation, -50, 50) || !inRange(rentGrowth, -50, 50) || !inRange(investmentRate, -50, 50)) return null;
  const months = tenure * 12, loanAmount = homePrice - downPayment;
  const emi = monthlyPayment(loanAmount, interestRate, months);
  const registryFees = homePrice * registryRate / 100, stampDuty = homePrice * stampRate / 100;
  const upfrontCosts = registryFees + stampDuty;
  const totalPayment = emi * months, totalInterest = Math.max(0, totalPayment - loanAmount);
  // Same initial funds and monthly budget for both choices. The cheaper side invests
  // the difference at each month end. Costs are not deducted twice from terminal wealth.
  const growth = Math.pow(1 + investmentRate / 100, 1 / 12);
  let renterInvestments = downPayment + upfrontCosts, buyerInvestments = 0;
  let balance = loanAmount, totalRentPaid = 0, firstBuyLeadMonth = null, buyerWealth = 0;
  for (let month = 1; month <= months; month++) {
    const rent = currentRent * Math.pow(1 + rentGrowth / 100, Math.floor((month - 1) / 12));
    const ownerMonthlyCost = emi + maintenance;
    renterInvestments = renterInvestments * growth + Math.max(0, ownerMonthlyCost - rent);
    buyerInvestments = buyerInvestments * growth + Math.max(0, rent - ownerMonthlyCost);
    totalRentPaid += rent;
    balance = Math.max(0, balance * (1 + interestRate / 1200) - emi);
    if (month === months) balance = 0;
    buyerWealth = homePrice * Math.pow(1 + appreciation / 100, month / 12) - balance + buyerInvestments;
    if (firstBuyLeadMonth === null && buyerWealth >= renterInvestments) firstBuyLeadMonth = month;
  }
  return { loanAmount, emi, totalPayment, totalInterest, registryFees, stampDuty, upfrontCosts,
    totalMaintenance: maintenance * months, totalInvestment: downPayment + upfrontCosts + totalPayment + maintenance * months,
    totalRentPaid, futureHomeValue: homePrice * Math.pow(1 + appreciation / 100, tenure),
    buyerInvestments, buyerWealth, renterWealth: renterInvestments, firstBuyLeadMonth };
}

export function debtComparison(bill, monthlyBudget) {
  if (!inRange(bill, 1, 1e8) || !inRange(monthlyBudget, 0, 1e8)) return null;
  // Explicit example rule: 5% of opening principal + interest/GST, minimum ₹500,
  // capped at the full balance. No new spending, late fees or missed payments.
  let balance = bill, minimumTotal = 0, minimumMonths = 0, firstMinimum = 0;
  while (balance > 0.005 && minimumMonths < 1200) {
    const charge = balance * 0.035 * 1.18;
    const payment = Math.min(balance + charge, Math.max(500, balance * 0.05 + charge));
    if (minimumMonths === 0) firstMinimum = payment;
    balance = Math.max(0, balance + charge - payment);
    minimumTotal += payment;
    minimumMonths++;
  }
  const processingFee = Math.max(bill * 0.015, 199) * 1.18;
  const options = [3, 6, 12, 24].map(months => {
    const emi = monthlyPayment(bill, 15, months);
    const interest = emi * months - bill, gst = interest * 0.18;
    // EMI interest declines; the first month has the largest GST. Include the
    // processing fee in the first-month cash need, rather than hiding it.
    const firstMonthPayment = emi + bill * (0.15 / 12) * 0.18 + processingFee;
    return { months, emi, firstMonthPayment, processingFee, interest, gst,
      totalExtraCost: interest + gst + processingFee, totalPaid: emi * months + gst + processingFee,
      affordable: firstMonthPayment <= monthlyBudget };
  });
  const recommended = options.find(option => option.affordable)?.months ?? null;
  return { firstMinimum, minimumTotal, minimumMonths, minimumInterestAndTax: minimumTotal - bill,
    minimumAffordable: firstMinimum <= monthlyBudget, options, recommended };
}

export function emergencyPlan(expenses, currentFund, savings, jobType, coverageMonths) {
  if (!inRange(expenses, 1, 1e8) || !inRange(currentFund, 0, 1e10) || !inRange(savings, 0, 1e8)
    || !['salaried', 'self_employed', 'freelance'].includes(jobType)) return null;
  const months = coverageMonths ?? { salaried: 6, self_employed: 9, freelance: 12 }[jobType];
  if (!Number.isInteger(months) || !inRange(months, 1, 36)) return null;
  const target = expenses * months, gap = target - currentFund;
  return { months, target, gap, monthsToTarget: gap <= 0 ? 0 : savings > 0 ? Math.ceil(gap / savings) : null };
}

export function shoppingSavings({ price, discountRate, discountCap, cashbackRate, cashbackCap, fee, stackable }) {
  if (!inRange(price, 1, 1e9) || !inRange(discountRate, 0, 100) || !inRange(cashbackRate, 0, 100)
    || !inRange(discountCap, 0, 1e9) || !inRange(cashbackCap, 0, 1e9) || !inRange(fee, 0, 1e9)) return null;
  const discount = Math.min(price * discountRate / 100, discountCap);
  const upfrontPrice = price - discount;
  // Without explicit confirmation, do not add rewards to the discount. Calculate
  // cashback separately as an alternative, based on the original price.
  const cashback = Math.min((stackable ? upfrontPrice : price) * cashbackRate / 100, cashbackCap);
  const combined = stackable ? discount + cashback : Math.max(discount, cashback);
  return { discount, upfrontPrice, cashback, benefit: combined, netSaving: combined - fee,
    effectiveCost: price - combined + fee };
}

export function eligibleExamples(cards, amount) {
  return inRange(amount, 0, 1e9) ? cards.filter(card => amount >= card.minFd) : [];
}

export function carComparison({ price, down, rate, months, km, mileage, fuel, insurance, maintenance, parking, cab, resale }) {
  if (!inRange(price, 1, 1e9) || !inRange(down, 0, price) || !inRange(rate, 0, 100)
    || !Number.isInteger(months) || !inRange(months, 12, 120) || !inRange(km, 0, 1e5)
    || !inRange(mileage, 1, 100) || !inRange(fuel, 0, 1000) || !inRange(insurance, 0, 1e7)
    || !inRange(maintenance, 0, 1e7) || !inRange(parking, 0, 1e6) || !inRange(cab, 0, 1e7)
    || !inRange(resale, 0, price)) return null;
  const emi = monthlyPayment(price - down, rate, months);
  const monthlyRunning = km / mileage * fuel + (insurance + maintenance) / 12 + parking;
  const monthlyOutflow = emi + monthlyRunning;
  const carCash = down + monthlyOutflow * months;
  const carNet = carCash - resale;
  const cabTotal = cab * months;
  return { emi, monthlyRunning, monthlyOutflow, carCash, carNet, cabTotal, difference: carNet - cabTotal,
    breakEvenCab: carNet / months };
}

// ---- Everyday calculators added 25 November 2026 ----
// Any loan (personal, bike, phone, education): EMI, interest and the upfront fee shown separately.
export function loanEmi({ amount, rate, months, feePercent = 0 }) {
  if (!inRange(amount, 1, 1e10) || !inRange(feePercent, 0, 10)) return null;
  const emi = monthlyPayment(amount, rate, months);
  if (emi === null) return null;
  const totalPaid = emi * months, interest = Math.max(0, totalPaid - amount);
  const fee = amount * feePercent / 100 * 1.18; // fee plus 18% GST on the fee
  const years = [];
  let balance = amount;
  for (let m = 1; m <= months; m++) {
    const int = balance * rate / 1200;
    balance = Math.max(0, balance + int - emi);
    if (m % 12 === 0 || m === months) years.push({ month: m, balance: m === months ? 0 : balance });
  }
  return { emi, totalPaid, interest, fee, totalCost: interest + fee, years };
}

// Monthly SIP / RD-style saving with optional yearly increase. Instalment at the start of each month.
export function sipValue({ monthly, annualReturn, years, stepUp = 0 }) {
  if (!inRange(monthly, 1, 1e8) || !inRange(annualReturn, 0, 50) || !Number.isInteger(years)
    || !inRange(years, 1, 50) || !inRange(stepUp, 0, 50)) return null;
  const r = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
  let value = 0, invested = 0, instalment = monthly;
  for (let m = 1; m <= years * 12; m++) {
    if (m > 1 && (m - 1) % 12 === 0) instalment *= 1 + stepUp / 100;
    value = (value + instalment) * (1 + r);
    invested += instalment;
  }
  return { value, invested, gain: value - invested };
}

// Monthly amount needed to reach a goal (no yearly increase).
export function sipForGoal({ goal, annualReturn, years, current = 0 }) {
  if (!inRange(goal, 1, 1e11) || !inRange(annualReturn, 0, 50) || !Number.isInteger(years)
    || !inRange(years, 1, 50) || !inRange(current, 0, 1e11)) return null;
  const n = years * 12, r = Math.pow(1 + annualReturn / 100, 1 / 12) - 1;
  const fromCurrent = current * Math.pow(1 + r, n), left = goal - fromCurrent;
  if (left <= 0) return { monthly: 0, fromCurrent };
  const factor = r === 0 ? n : ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  return { monthly: left / factor, fromCurrent };
}

// Fixed deposit with quarterly compounding (the usual bank method), before tax.
export function fdMaturity({ principal, rate, months }) {
  if (!inRange(principal, 1, 1e11) || !inRange(rate, 0, 30) || !Number.isInteger(months) || !inRange(months, 1, 600)) return null;
  const maturity = principal * Math.pow(1 + rate / 400, months / 3);
  return { maturity, interest: maturity - principal };
}

// Recurring deposit: each instalment compounds quarterly for the time it stays, before tax.
export function rdMaturity({ monthly, rate, months }) {
  if (!inRange(monthly, 1, 1e9) || !inRange(rate, 0, 30) || !Number.isInteger(months) || !inRange(months, 1, 600)) return null;
  let maturity = 0;
  for (let k = 0; k < months; k++) maturity += monthly * Math.pow(1 + rate / 400, (months - k) / 3);
  const deposited = monthly * months;
  return { maturity, deposited, interest: maturity - deposited };
}

// Monthly budget against the common 50/30/20 rule; EMIs counted as needs and checked on their own.
export function budgetPlan({ income, needs, wants, emi = 0 }) {
  if (!inRange(income, 1, 1e9) || !inRange(needs, 0, 1e9) || !inRange(wants, 0, 1e9) || !inRange(emi, 0, 1e9)) return null;
  const spent = needs + wants + emi, saving = income - spent;
  const pct = v => v / income * 100;
  return { spent, saving, needsPct: pct(needs + emi), wantsPct: pct(wants), savingPct: pct(saving), emiPct: pct(emi),
    target: { needs: income * 0.5, wants: income * 0.3, saving: income * 0.2 } };
}
