export const TEXT_PREFERENCES_VERSION = '2026-12-02';
export const VISIT_TEXT = 'I agree to receive automated text messages from The Pink Elephant Piercing & Tattoo Parlor at the number provided about my appointments, queue status, and visit reminders.';
export const PROMO_TEXT = 'I agree to receive recurring automated promotional text messages from The Pink Elephant Piercing & Tattoo Parlor at the number provided about specials, events, and offers. Consent is not a condition of purchase or service.';
export const TEXT_DISCLOSURE = 'Both choices are optional. Message frequency varies. Message and data rates may apply. Reply STOP to opt out. For help, call 832-266-6917. Only select a box if you own or are authorized to use this phone number.';
export function makeTextPreferences(form: Record<string, unknown>, recordedAt: string) {
  return {
    version: TEXT_PREFERENCES_VERSION,
    recordedAt,
    phone: String(form.phone || '').trim(),
    contactRole: form.type === 'minor-piercing' ? 'parent_or_guardian' : 'customer',
    transactional: { agreed: form.transactionalTexts === true, wording: VISIT_TEXT },
    promotional: { agreed: form.promotionalTexts === true, wording: PROMO_TEXT },
    disclosure: TEXT_DISCLOSURE,
    source: 'consent_form',
  };
}
export function textPreferenceStatus(value: unknown): string {
  return value === true ? 'Opted in' : value === false ? 'Not opted in' : 'Not recorded';
}
export function textPreferencesMatch(saved: any, expected: ReturnType<typeof makeTextPreferences>): boolean {
  return saved?.version === expected.version && saved?.recordedAt === expected.recordedAt &&
    saved?.phone === expected.phone && saved?.contactRole === expected.contactRole && saved?.source === expected.source &&
    saved?.transactional?.agreed === expected.transactional.agreed && saved?.transactional?.wording === expected.transactional.wording &&
    saved?.promotional?.agreed === expected.promotional.agreed && saved?.promotional?.wording === expected.promotional.wording &&
    saved?.disclosure === expected.disclosure;
}
