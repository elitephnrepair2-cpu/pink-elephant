import assert from 'node:assert/strict';
import {makeTextPreferences, textPreferencesMatch, textPreferenceStatus, VISIT_TEXT, PROMO_TEXT} from '../src/textPreferences.ts';
for (const visit of [false,true]) for (const promo of [false,true]) {
  const saved=makeTextPreferences({phone:' 5550000000 ',transactionalTexts:visit,promotionalTexts:promo,type:'minor-piercing'},'2026-12-02T17:00:00Z');
  assert.equal(saved.transactional.agreed,visit);
  assert.equal(saved.promotional.agreed,promo);
  assert.equal(saved.policyVersion,'2026-12-02');
  assert.equal(saved.smsTermsUrl,'https://www.pinkelephantparlor.com/sms-terms');
  assert.equal(textPreferencesMatch({...saved, privacyPolicyUrl: undefined},saved),false);
  assert.equal(saved.phone,'5550000000');
  assert.equal(saved.contactRole,'parent_or_guardian');
  assert.equal(saved.transactional.wording,VISIT_TEXT);
  assert.equal(saved.promotional.wording,PROMO_TEXT);
  assert.ok(textPreferencesMatch(JSON.parse(JSON.stringify(saved)),saved));
  assert.equal(textPreferencesMatch({...saved,promotional:{...saved.promotional,agreed:!promo}},saved),false);
  assert.equal(textPreferencesMatch(undefined,saved),false);
}
const defaults=makeTextPreferences({},'2026-12-02T17:00:00Z');
assert.equal(defaults.promotional.agreed,false);
assert.equal(defaults.transactional.agreed,false);
assert.equal(textPreferenceStatus(undefined),'Not recorded');
assert.equal(textPreferenceStatus(false),'Not opted in');
assert.equal(makeTextPreferences({promotionalTexts:'true'},'x').promotional.agreed,false);
console.log('Text preference choices, saved snapshot, and read-back checks passed');
