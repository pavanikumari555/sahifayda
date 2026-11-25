import { BudgetPlanner } from '../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../tool-page';

const path = '/budget-planner/';
const description = "Check your monthly income, needs, EMIs and wants against the 50/30/20 rule and see how much you save.";
export const metadata = toolMetadata({ path, language: 'en', title: "Monthly Budget Planner (India): 50/30/20 Rule | SahiFayda", description });

export default function Page() {
  return (
    <ToolPage language="en" path={path} title="Monthly Budget Planner" intro="Salary finishes before the month ends? Put in your numbers to see where the money goes and what to change first." steps={["Enter your monthly take-home income.","Enter needs (rent, groceries, bills) and all EMIs.","Enter wants such as eating out and shopping.","Read the plain suggestions below the bars."]}>
      <BudgetPlanner language="en" />
      <ToolStructuredData language="en" name="SahiFayda Monthly Budget Planner" description={description} />
    </ToolPage>
  );
}
