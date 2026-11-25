import { FdRdCalculator } from '../../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../../tool-page';

const path = '/fd-rd-calculator/';
const description = "तिमाही चक्रवृद्धि से FD या RD की मैच्योरिटी रकम और ब्याज जानें।";
export const metadata = toolMetadata({ path, language: 'hi', title: "FD और RD कैलकुलेटर: मैच्योरिटी रकम और ब्याज | सहीफ़ायदा", description });

export default function Page() {
  return (
    <ToolPage language="hi" path={path} title="FD और RD कैलकुलेटर" intro="देखें कि आपकी FD या हर महीने की RD मैच्योरिटी पर टैक्स से पहले कितना देगी।" steps={["FD (एक बार) या RD (हर महीने) चुनें।","रकम और बैंक की ब्याज दर भरें।","महीने भरें।","याद रखें, FD का ब्याज टैक्सेबल है।"]}>
      <FdRdCalculator language="hi" />
      <ToolStructuredData language="hi" name="सहीफ़ायदा FD और RD कैलकुलेटर" description={description} />
    </ToolPage>
  );
}
