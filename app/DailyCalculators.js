'use client';
import { useState } from 'react';
import { CalculatorField, CalculatorStat, money } from './calculator-fields';
import { numericInput as n, loanEmi, sipValue, sipForGoal, fdMaturity, rdMaturity, budgetPlan } from '../lib/calculator-math.mjs';

// Simple everyday calculators. Numbers stay in this browser tab; nothing is sent anywhere.
const invalid = hi => <p className="calc-error" role="status">{hi ? 'सही आँकड़े भरें; खाली या गलत मान पर नतीजा नहीं दिखाया जाता।' : 'Enter valid numbers; no result is shown for empty or invalid values.'}</p>;
const note = (hi, en, hiText) => <p className="calc-note">{hi ? hiText : en}</p>;

export function LoanEmiCalculator({ language = 'en' }) {
  const hi = language === 'hi';
  const [amount, setAmount] = useState(500000), [rate, setRate] = useState(12), [years, setYears] = useState(5), [fee, setFee] = useState(2);
  const months = Math.round(n(years) * 12);
  const r = loanEmi({ amount: n(amount), rate: n(rate), months, feePercent: n(fee) });
  return <section className="calc-shell">
    <h2>{hi ? 'लोन की EMI कितनी बनेगी?' : 'What will your loan EMI be?'}</h2>
    <p>{hi ? 'पर्सनल, बाइक, मोबाइल या एजुकेशन लोन: EMI, कुल ब्याज और प्रोसेसिंग फ़ीस एक साथ देखें।' : 'Personal, bike, phone or education loan: see the EMI, total interest and processing fee together.'}</p>
    <div className="calc-grid">
      <CalculatorField label={hi ? 'लोन की रकम (₹)' : 'Loan amount (₹)'} value={amount} onChange={setAmount}/>
      <CalculatorField label={hi ? 'सालाना ब्याज दर (%)' : 'Annual interest rate (%)'} value={rate} onChange={setRate} max={60}/>
      <CalculatorField label={hi ? 'कितने साल' : 'Years'} value={years} onChange={setYears} max={30} step={0.5}/>
      <CalculatorField label={hi ? 'प्रोसेसिंग फ़ीस (% , GST अलग)' : 'Processing fee (%, before GST)'} value={fee} onChange={setFee} max={10}/>
    </div>
    {!r ? invalid(hi) : <div className="calc-panel" role="status">
      <CalculatorStat label={hi ? 'हर महीने EMI' : 'Monthly EMI'}>{money(r.emi)}</CalculatorStat>
      <CalculatorStat label={hi ? 'कुल ब्याज' : 'Total interest'}>{money(r.interest)}</CalculatorStat>
      <CalculatorStat label={hi ? 'प्रोसेसिंग फ़ीस + 18% GST' : 'Processing fee + 18% GST'}>{money(r.fee)}</CalculatorStat>
      <CalculatorStat label={hi ? 'लोन की कुल अतिरिक्त लागत' : 'Total extra cost of the loan'}>{money(r.totalCost)}</CalculatorStat>
      <p>{hi ? `आप ${money(n(amount))} लेकर कुल ${money(r.totalPaid + r.fee)} चुकाएँगे।` : `You borrow ${money(n(amount))} and pay back ${money(r.totalPaid + r.fee)} in total.`}</p>
      <details><summary>{hi ? 'हर साल के अंत में बचा लोन' : 'Loan left at the end of each year'}</summary>
        <ul>{r.years.map(y => <li key={y.month}>{hi ? `महीना ${y.month}` : `Month ${y.month}`}: {money(y.balance)}</li>)}</ul></details>
    </div>}
    {note(hi, 'Tip: compare loans by total extra cost, not only by EMI. A longer loan lowers the EMI but raises the interest. Insurance add-ons, late fees and prepayment charges are not included; check them with the lender.',
      'सुझाव: लोन की तुलना सिर्फ़ EMI से नहीं, कुल अतिरिक्त लागत से करें। लंबा लोन EMI घटाता है पर ब्याज बढ़ाता है। बीमा, लेट फ़ीस और प्रीपेमेंट चार्ज इसमें शामिल नहीं हैं; इन्हें लोन देने वाले से पूछें।')}
  </section>;
}

export function SipCalculator({ language = 'en' }) {
  const hi = language === 'hi';
  const [mode, setMode] = useState('grow');
  const [monthly, setMonthly] = useState(5000), [ret, setRet] = useState(12), [years, setYears] = useState(10), [step, setStep] = useState(0);
  const [goal, setGoal] = useState(1000000), [current, setCurrent] = useState(0);
  const y = n(years);
  const grow = mode === 'grow' ? sipValue({ monthly: n(monthly), annualReturn: n(ret), years: y, stepUp: n(step) }) : null;
  const need = mode === 'goal' ? sipForGoal({ goal: n(goal), annualReturn: n(ret), years: y, current: n(current) }) : null;
  return <section className="calc-shell">
    <h2>{hi ? 'हर महीने थोड़ी बचत से कितना बनेगा?' : 'How much can a small monthly saving grow?'}</h2>
    <p>{hi ? 'SIP या हर महीने की बचत का अनुमान, या किसी लक्ष्य (शादी, पढ़ाई, घर) के लिए हर महीने कितना चाहिए।' : 'Estimate a SIP or monthly saving, or find how much to save each month for a goal such as a wedding, education or a home.'}</p>
    <div className="calc-grid">
      <label className="calc-field"><span>{hi ? 'क्या जानना है?' : 'What do you want to know?'}</span>
        <select value={mode} onChange={e => setMode(e.target.value)}>
          <option value="grow">{hi ? 'मेरी बचत कितनी बढ़ेगी' : 'How much my saving grows'}</option>
          <option value="goal">{hi ? 'लक्ष्य के लिए हर महीने कितना' : 'Monthly amount for a goal'}</option>
        </select></label>
      {mode === 'grow' ? <>
        <CalculatorField label={hi ? 'हर महीने (₹)' : 'Every month (₹)'} value={monthly} onChange={setMonthly}/>
        <CalculatorField label={hi ? 'हर साल बचत बढ़ाएँ (%)' : 'Increase saving each year (%)'} value={step} onChange={setStep} max={50}/>
      </> : <>
        <CalculatorField label={hi ? 'लक्ष्य की रकम (₹)' : 'Goal amount (₹)'} value={goal} onChange={setGoal}/>
        <CalculatorField label={hi ? 'अभी जमा रकम (₹)' : 'Money already saved (₹)'} value={current} onChange={setCurrent}/>
      </>}
      <CalculatorField label={hi ? 'अनुमानित सालाना रिटर्न (%)' : 'Expected yearly return (%)'} value={ret} onChange={setRet} max={50}/>
      <CalculatorField label={hi ? 'कितने साल' : 'Years'} value={years} onChange={setYears} min={1} max={50} step={1}/>
    </div>
    {mode === 'grow' && (!grow ? invalid(hi) : <div className="calc-panel" role="status">
      <CalculatorStat label={hi ? 'अनुमानित कुल रकम' : 'Estimated value'}>{money(grow.value)}</CalculatorStat>
      <CalculatorStat label={hi ? 'आपने जमा किए' : 'You put in'}>{money(grow.invested)}</CalculatorStat>
      <CalculatorStat label={hi ? 'अनुमानित बढ़त' : 'Estimated growth'}>{money(grow.gain)}</CalculatorStat>
    </div>)}
    {mode === 'goal' && (!need ? invalid(hi) : <div className="calc-panel" role="status">
      <CalculatorStat label={hi ? 'हर महीने लगभग बचाएँ' : 'Save about this each month'}>{need.monthly === 0 ? (hi ? 'अभी की बचत ही काफ़ी है' : 'Your current savings are enough') : money(need.monthly)}</CalculatorStat>
      {n(current) > 0 && <CalculatorStat label={hi ? 'अभी की रकम बढ़कर' : 'Current savings grow to'}>{money(need.fromCurrent)}</CalculatorStat>}
    </div>)}
    {note(hi, 'Returns are an assumption, not a promise. Equity mutual funds can go down, especially in the short term; FDs and RDs give lower but fixed interest. Try a lower return (for example 8%) to see a careful estimate. Tax and fund charges are not included. Inflation also matters: ₹10 lakh after 10 years will buy less than today.',
      'रिटर्न एक अनुमान है, वादा नहीं। इक्विटी म्यूचुअल फ़ंड घट भी सकते हैं, खासकर कम समय में; FD और RD में कम लेकिन तय ब्याज मिलता है। सावधान अनुमान के लिए कम रिटर्न (जैसे 8%) डालकर देखें। टैक्स और फ़ंड के चार्ज शामिल नहीं हैं। महँगाई भी देखें: 10 साल बाद ₹10 लाख में आज से कम सामान आएगा।')}
  </section>;
}

export function FdRdCalculator({ language = 'en' }) {
  const hi = language === 'hi';
  const [kind, setKind] = useState('fd');
  const [amount, setAmount] = useState(100000), [monthly, setMonthly] = useState(2000), [rate, setRate] = useState(7), [months, setMonths] = useState(12);
  const m = n(months);
  const fd = kind === 'fd' ? fdMaturity({ principal: n(amount), rate: n(rate), months: m }) : null;
  const rd = kind === 'rd' ? rdMaturity({ monthly: n(monthly), rate: n(rate), months: m }) : null;
  const res = fd || rd;
  return <section className="calc-shell">
    <h2>{hi ? 'FD या RD पर कितना ब्याज मिलेगा?' : 'How much interest will your FD or RD earn?'}</h2>
    <p>{hi ? 'बैंक या पोस्ट ऑफ़िस की दर भरें और मैच्योरिटी पर मिलने वाली रकम देखें।' : 'Enter the bank or post-office rate and see the amount you get at maturity.'}</p>
    <div className="calc-grid">
      <label className="calc-field"><span>{hi ? 'जमा का प्रकार' : 'Deposit type'}</span>
        <select value={kind} onChange={e => setKind(e.target.value)}>
          <option value="fd">{hi ? 'FD: एक बार में जमा' : 'FD: one-time deposit'}</option>
          <option value="rd">{hi ? 'RD: हर महीने जमा' : 'RD: monthly deposit'}</option>
        </select></label>
      {kind === 'fd'
        ? <CalculatorField label={hi ? 'जमा रकम (₹)' : 'Deposit amount (₹)'} value={amount} onChange={setAmount}/>
        : <CalculatorField label={hi ? 'हर महीने जमा (₹)' : 'Monthly deposit (₹)'} value={monthly} onChange={setMonthly}/>}
      <CalculatorField label={hi ? 'सालाना ब्याज दर (%)' : 'Annual interest rate (%)'} value={rate} onChange={setRate} max={30}/>
      <CalculatorField label={hi ? 'कितने महीने' : 'Months'} value={months} onChange={setMonths} min={1} max={600} step={1}/>
    </div>
    {!res ? invalid(hi) : <div className="calc-panel" role="status">
      <CalculatorStat label={hi ? 'मैच्योरिटी पर मिलेगा' : 'Maturity amount'}>{money(res.maturity)}</CalculatorStat>
      <CalculatorStat label={hi ? 'कुल ब्याज (टैक्स से पहले)' : 'Total interest (before tax)'}>{money(res.interest)}</CalculatorStat>
      {rd && <CalculatorStat label={hi ? 'आपने जमा किए' : 'You deposited'}>{money(rd.deposited)}</CalculatorStat>}
    </div>}
    {note(hi, 'Most Indian banks compound FD and RD interest every quarter, which this uses; your bank may differ. FD interest is taxable, and TDS may be cut when yearly interest crosses the bank limit; Form 15G/15H can be used only if you are eligible. Bank deposits are insured by DICGC up to ₹5 lakh per person per bank. Breaking an FD early usually costs a penalty.',
      'ज़्यादातर भारतीय बैंक FD और RD का ब्याज हर तिमाही जोड़ते हैं; यही तरीका यहाँ है, आपका बैंक अलग हो सकता है। FD का ब्याज टैक्सेबल है, और सालाना ब्याज बैंक की सीमा से ऊपर जाने पर TDS कट सकता है; Form 15G/15H सिर्फ़ पात्र होने पर भरें। DICGC हर बैंक में हर व्यक्ति की ₹5 लाख तक की जमा का बीमा करता है। FD समय से पहले तोड़ने पर आमतौर पर पेनल्टी लगती है।')}
  </section>;
}

export function BudgetPlanner({ language = 'en' }) {
  const hi = language === 'hi';
  const [income, setIncome] = useState(40000), [needs, setNeeds] = useState(18000), [wants, setWants] = useState(8000), [emi, setEmi] = useState(5000);
  const b = budgetPlan({ income: n(income), needs: n(needs), wants: n(wants), emi: n(emi) });
  const pct = v => Math.round(v) + '%';
  const advice = !b ? [] : [
    b.saving < 0 && (hi ? `खर्च आय से ${money(-b.saving)} ज़्यादा है। पहले चाहतों (wants) का खर्च घटाएँ और नया उधार न लें।` : `You spend ${money(-b.saving)} more than you earn. Cut wants first and avoid new borrowing.`),
    b.emiPct > 40 && (hi ? `EMI आय का ${pct(b.emiPct)} है। 40% से ऊपर EMI जोखिम भरी मानी जाती है; नया लोन लेने से पहले रुकें।` : `EMIs take ${pct(b.emiPct)} of income. Above 40% is generally risky; pause before taking any new loan.`),
    b.saving >= 0 && b.savingPct < 20 && (hi ? `बचत ${pct(b.savingPct)} है। 20% (${money(b.target.saving)}) का लक्ष्य रखें; सैलरी आते ही बचत अलग करें।` : `Saving is ${pct(b.savingPct)}. Aim for 20% (${money(b.target.saving)}); move it aside the day salary arrives.`),
    b.savingPct >= 20 && (hi ? 'बढ़िया! बचत 20% या उससे ज़्यादा है। पहले इमरजेंसी फ़ंड पूरा करें, फिर लक्ष्यों के लिए निवेश करें।' : 'Good! You save 20% or more. Finish your emergency fund first, then invest for goals.'),
  ].filter(Boolean);
  const bar = (label, value, target, color) => <div style={{ margin: '10px 0' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span>{label}</span><strong>{pct(value)} <small>({hi ? 'लक्ष्य' : 'target'} {target})</small></strong></div>
    <div style={{ height: 10, borderRadius: 6, background: 'var(--line,#e2e8f0)', overflow: 'hidden' }}><div style={{ width: Math.max(0, Math.min(100, value)) + '%', height: '100%', background: color }}/></div>
  </div>;
  return <section className="calc-shell">
    <h2>{hi ? 'महीने का बजट: पैसा कहाँ जा रहा है?' : 'Monthly budget: where does the money go?'}</h2>
    <p>{hi ? 'अपनी आय और खर्च भरें। 50/30/20 नियम से तुलना होगी: 50% ज़रूरतें, 30% चाहतें, 20% बचत।' : 'Enter income and spending. It is compared with the 50/30/20 rule: 50% needs, 30% wants, 20% saving.'}</p>
    <div className="calc-grid">
      <CalculatorField label={hi ? 'महीने की आय, हाथ में (₹)' : 'Monthly take-home income (₹)'} value={income} onChange={setIncome}/>
      <CalculatorField label={hi ? 'ज़रूरतें: किराया, राशन, बिल, फ़ीस (₹)' : 'Needs: rent, groceries, bills, fees (₹)'} value={needs} onChange={setNeeds}/>
      <CalculatorField label={hi ? 'सभी EMI (₹)' : 'All EMIs (₹)'} value={emi} onChange={setEmi}/>
      <CalculatorField label={hi ? 'चाहतें: बाहर खाना, शॉपिंग, घूमना (₹)' : 'Wants: eating out, shopping, trips (₹)'} value={wants} onChange={setWants}/>
    </div>
    {!b ? invalid(hi) : <div className="calc-panel" role="status">
      <CalculatorStat label={b.saving >= 0 ? (hi ? 'हर महीने बचत' : 'Saved each month') : (hi ? 'हर महीने कमी' : 'Monthly shortfall')}>{money(Math.abs(b.saving))}</CalculatorStat>
      {bar(hi ? 'ज़रूरतें + EMI' : 'Needs + EMIs', b.needsPct, '50%', '#03224a')}
      {bar(hi ? 'चाहतें' : 'Wants', b.wantsPct, '30%', '#eba500')}
      {bar(hi ? 'बचत' : 'Saving', b.savingPct, '20%', '#058c6f')}
      <ul>{advice.map(a => <li key={a}>{a}</li>)}</ul>
    </div>}
    {note(hi, '50/30/20 is a simple starting rule, not a law. In big cities rent alone can be high; then keep wants lower. Pay credit card bills in full, and never use one loan to repay another.',
      '50/30/20 एक आसान शुरुआती नियम है, कानून नहीं। बड़े शहरों में अकेला किराया ज़्यादा हो सकता है; तब चाहतें कम रखें। क्रेडिट कार्ड का पूरा बिल भरें, और एक लोन चुकाने के लिए दूसरा लोन न लें।')}
  </section>;
}
