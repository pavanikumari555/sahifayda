import { LoanEmiCalculator } from '../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../tool-page';

const path = '/loan-emi-calculator/';
const description = "Find the monthly EMI, total interest and processing fee for a personal, bike, phone or education loan.";
export const metadata = toolMetadata({ path, language: 'en', title: "Loan EMI Calculator (India): Personal, Bike, Education Loan | SahiFayda", description });

export default function Page() {
  return (
    <ToolPage language="en" path={path} title="Loan EMI Calculator" intro="Before taking any loan, see what it really costs: the EMI, the total interest and the processing fee with GST." steps={["Enter the loan amount.","Enter the annual interest rate the lender quoted and the number of years.","Add the processing fee percentage.","Compare loans by total extra cost, not only by EMI."]}>
      <LoanEmiCalculator language="en" />
      <ToolStructuredData language="en" name="SahiFayda Loan EMI Calculator" description={description} />
    </ToolPage>
  );
}
