import {test} from 'node:test';import assert from 'node:assert/strict';
import {reviewUntil} from '../supabase/functions/_shared/reviewed-products.mjs';
import {directorySeed} from '../supabase/functions/_shared/directory-seed.mjs';
// Uses the REAL clock on purpose. Other tests fix the date, so this one keeps the expiry visible.
const today=new Date().toISOString().slice(0,10);
const hint='Re-check the official sources first, and only then change the date. The owner does this, not the tests.';
test('reviewed product data has not passed its review date',()=>{
 assert.ok(reviewUntil>=today,`reviewUntil ${reviewUntil} is before today ${today}. Product answers now fail closed. ${hint}`);
});
test('every directory seed record has not passed its review_until date',()=>{
 const stale=directorySeed.filter(p=>p.review_until<today).map(p=>`${p.id} (${p.review_until})`);
 assert.ok(stale.length===0,`${stale.length} of ${directorySeed.length} directory records are past review_until (today ${today}): ${stale.join(', ')}. ${hint}`);
});
