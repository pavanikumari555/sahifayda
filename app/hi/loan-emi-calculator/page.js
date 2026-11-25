import { LoanEmiCalculator } from '../../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../../tool-page';

const path = '/loan-emi-calculator/';
const description = "पर्सनल, बाइक, मोबाइल या एजुकेशन लोन की मासिक EMI, कुल ब्याज और प्रोसेसिंग फ़ीस जानें।";
export const metadata = toolMetadata({ path, language: 'hi', title: "लोन EMI कैलकुलेटर: पर्सनल, बाइक, एजुकेशन लोन | सहीफ़ायदा", description });

export default function Page() {
  return (
    <ToolPage language="hi" path={path} title="लोन EMI कैलकुलेटर" intro="कोई भी लोन लेने से पहले उसकी असली लागत देखें: EMI, कुल ब्याज और GST सहित प्रोसेसिंग फ़ीस।" steps={["लोन की रकम भरें।","लोन देने वाले की बताई सालाना ब्याज दर और साल भरें।","प्रोसेसिंग फ़ीस का प्रतिशत भरें।","लोन की तुलना सिर्फ़ EMI से नहीं, कुल अतिरिक्त लागत से करें।"]}>
      <LoanEmiCalculator language="hi" />
      <ToolStructuredData language="hi" name="सहीफ़ायदा लोन EMI कैलकुलेटर" description={description} />
    </ToolPage>
  );
}
