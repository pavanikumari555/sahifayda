import { BudgetPlanner } from '../../DailyCalculators';
import ToolPage, { ToolStructuredData, toolMetadata } from '../../tool-page';

const path = '/budget-planner/';
const description = "महीने की आय, ज़रूरतें, EMI और चाहतें 50/30/20 नियम से मिलाएँ और देखें कितनी बचत हो रही है।";
export const metadata = toolMetadata({ path, language: 'hi', title: "महीने का बजट प्लानर: 50/30/20 नियम | सहीफ़ायदा", description });

export default function Page() {
  return (
    <ToolPage language="hi" path={path} title="महीने का बजट प्लानर" intro="महीना खत्म होने से पहले सैलरी खत्म हो जाती है? अपने आँकड़े भरें और देखें पैसा कहाँ जा रहा है और पहले क्या बदलें।" steps={["महीने की हाथ में आने वाली आय भरें।","ज़रूरतें (किराया, राशन, बिल) और सभी EMI भरें।","चाहतें जैसे बाहर खाना और शॉपिंग भरें।","बार के नीचे दिए आसान सुझाव पढ़ें।"]}>
      <BudgetPlanner language="hi" />
      <ToolStructuredData language="hi" name="सहीफ़ायदा महीने का बजट प्लानर" description={description} />
    </ToolPage>
  );
}
