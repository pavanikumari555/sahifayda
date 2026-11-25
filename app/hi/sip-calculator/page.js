import { SipCalculator } from '../../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../../tool-page';

const path = '/sip-calculator/';
const description = "हर महीने की SIP या बचत कितनी बढ़ सकती है, या लक्ष्य के लिए हर महीने कितना बचाएँ, इसका अनुमान लगाएँ।";
export const metadata = toolMetadata({ path, language: 'hi', title: "SIP कैलकुलेटर: हर महीने की बचत और लक्ष्य | सहीफ़ायदा", description });

export default function Page() {
  return (
    <ToolPage language="hi" path={path} title="SIP और बचत लक्ष्य कैलकुलेटर" intro="थोड़ी-थोड़ी मासिक बचत भी बड़ी रकम बनती है। बढ़त का अनुमान देखें, या लक्ष्य के लिए हर महीने कितना चाहिए।" steps={["चुनें: बचत कितनी बढ़ेगी, या लक्ष्य के लिए कितना चाहिए।","हर महीने की रकम या लक्ष्य भरें।","सावधान अनुमानित रिटर्न और साल भरें।","कम रिटर्न डालकर भी देखें; रिटर्न पक्का नहीं होता।"]}>
      <SipCalculator language="hi" />
      <ToolStructuredData language="hi" name="सहीफ़ायदा SIP और बचत लक्ष्य कैलकुलेटर" description={description} />
    </ToolPage>
  );
}
