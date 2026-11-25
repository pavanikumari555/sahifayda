import { SipCalculator } from '../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../tool-page';

const path = '/sip-calculator/';
const description = "Estimate how a monthly SIP or saving may grow, or how much to save each month for a goal.";
export const metadata = toolMetadata({ path, language: 'en', title: "SIP Calculator (India): Monthly Saving and Goal Planner | SahiFayda", description });

export default function Page() {
  return (
    <ToolPage language="en" path={path} title="SIP & Savings Goal Calculator" intro="Small monthly savings add up. See an estimate of growth, or how much you need each month for a goal." steps={["Choose: how much my saving grows, or how much I need for a goal.","Enter the monthly amount or the goal.","Enter a careful expected return and the number of years.","Try a lower return too; returns are not guaranteed."]}>
      <SipCalculator language="en" />
      <ToolStructuredData language="en" name="SahiFayda SIP & Savings Goal Calculator" description={description} />
    </ToolPage>
  );
}
