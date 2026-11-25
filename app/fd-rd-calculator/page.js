import { FdRdCalculator } from '../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../tool-page';

const path = '/fd-rd-calculator/';
const description = "Find the maturity amount and interest of a fixed deposit or recurring deposit with quarterly compounding.";
export const metadata = toolMetadata({ path, language: 'en', title: "FD and RD Calculator (India): Maturity Amount and Interest | SahiFayda", description });

export default function Page() {
  return (
    <ToolPage language="en" path={path} title="FD & RD Calculator" intro="See how much your fixed deposit or monthly recurring deposit will give at maturity, before tax." steps={["Choose FD (one-time) or RD (monthly).","Enter the amount and the interest rate your bank offers.","Enter the number of months.","Remember that FD interest is taxable."]}>
      <FdRdCalculator language="en" />
      <ToolStructuredData language="en" name="SahiFayda FD & RD Calculator" description={description} />
    </ToolPage>
  );
}
