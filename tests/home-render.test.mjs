import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const require=createRequire(import.meta.url);
const {transformSync}=require('next/dist/build/swc');
const original=require.extensions['.js'];
const appRoot=resolve('app');
require.extensions['.css']=()=>{};
require.extensions['.js']=(module,filename)=>{
 if(filename.startsWith(appRoot+'\\')||filename.startsWith(appRoot+'/')){
  const {code}=transformSync(readFileSync(filename,'utf8'),{filename,jsc:{parser:{syntax:'ecmascript',jsx:true},transform:{react:{runtime:'automatic'}}},module:{type:'commonjs'}});
  module._compile(code,filename);
 }else original(module,filename);
};
// Same order as the tools array in app/ui.js. ui.js does not export it, so titles and paths are hardcoded here.
const paths=['/budget-planner/','/loan-emi-calculator/','/sip-calculator/','/fd-rd-calculator/','/home-loan-calculator/','/emergency-fund/','/debt-trap-calculator/','/cashback-discount-calculator/','/student-credit-cards/','/car-vs-uber/'];
const titles={
 en:['Monthly budget','Loan EMI','SIP & savings goal','FD & RD interest','Home loan or rent?','Emergency fund','Credit card bill','Card offers on shopping','First credit card','Car or cab?'],
 hi:['महीने का बजट','लोन EMI','SIP और बचत लक्ष्य','FD और RD ब्याज','घर खरीदें या किराया?','आपातकालीन फ़ंड','क्रेडिट कार्ड बिल','खरीदारी पर कार्ड ऑफ़र','पहला क्रेडिट कार्ड','कार या कैब?']
};
const oneLiners={
 en:['See where your salary goes','Monthly instalment and total cost','What monthly saving can grow to','What your bank deposit will pay','Does buying beat renting, and when','How much to keep for bad days','Minimum due or EMI, which costs less','Discount and cashback on a buy','No salary slip? Card against an FD','5-year cost of a car vs cabs'],
 hi:['सैलरी कहाँ जाती है, देखें','हर महीने की किस्त और कुल खर्च','हर महीने की बचत कितनी बनेगी','बैंक जमा पर कितना मिलेगा','खरीदना कब किराए से सस्ता पड़ता है','मुश्किल वक़्त के लिए कितना रखें','मिनिमम ड्यू भरें या EMI लें, कौन सस्ता','खरीद पर छूट और कैशबैक','सैलरी स्लिप नहीं? FD पर कार्ड','कार बनाम कैब: 5 साल का खर्च']
};
const escapeHtml=text=>text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const render=language=>{
 const file=resolve('app',...(language==='hi'?['hi']:[]),'page.js');
 return renderToStaticMarkup(React.createElement(require(file).default));
};
for(const language of ['en','hi']){
 const prefix=language==='hi'?'/hi':'';
 const html=render(language);
 const cards=[...html.matchAll(/<button\b[^>]*class="hp-tool-card[^"]*"[^>]*>[\s\S]*?<\/button>/g)].map(match=>match[0]);
 test(`homepage (${language}, DEFAULT settings only: useEffect does not run in SSR, so admin overrides are not covered) has an h1`,()=>{
  assert.match(html,/<h1[\s>]/);
 });
 test(`homepage (${language}, DEFAULT settings only) shows ten calculator card buttons with titles`,()=>{
  assert.equal(cards.length,10);
  cards.forEach((card,index)=>{
   assert.ok(card.includes('aria-pressed="'),'Missing aria-pressed on card '+index);
   assert.ok(card.includes('aria-controls="hp-tool-panel"'),'Missing aria-controls on card '+index);
   assert.ok(card.includes('<strong>'+escapeHtml(titles[language][index])+'</strong>'),'Wrong title on card '+index+' ('+language+')');
  });
 });
 test(`homepage (${language}, DEFAULT settings only) footer links to all ten tool pages`,()=>{
  const footer=html.slice(html.indexOf('<footer'));
  assert.ok(footer.length>0&&html.includes('<footer'),'Missing footer');
  for(const [index,path] of paths.entries()){
   const link=`<a href="${prefix+path}">${escapeHtml(titles[language][index])}</a>`;
   assert.ok(footer.includes(link),'Missing footer link '+link);
  }
 });
 test(`homepage (${language}, DEFAULT settings only) how-to box shows three steps`,()=>{
  const box=html.match(/<div class="hp-howto"[\s\S]*?<\/ol>/);
  assert.ok(box,'Missing how-to box');
  assert.equal((box[0].match(/<li>/g)||[]).length,3);
 });
 test(`homepage (${language}, DEFAULT settings only) language switch points to the other language and has no NaN`,()=>{
  const other=language==='hi'?'/':'/hi/';
  assert.match(html,new RegExp(`<a class="hp-lang" href="${other}" hrefLang="${language==='hi'?'en':'hi'}"`,'i'));
  assert.ok(!html.includes('NaN'),'HTML contains NaN');
 });
 test(`homepage (${language}, DEFAULT settings only) each card shows its one-line description`,()=>{
  assert.equal(cards.length,10);
  cards.forEach((card,index)=>{
   assert.ok(card.includes('<span class="hp-tool-text">'+escapeHtml(oneLiners[language][index])+'</span>'),'Wrong one-liner on card '+index+' ('+language+')');
  });
 });
}
