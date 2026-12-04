/** Keep server details (which can contain customer data) out of customer alerts. */
export function submissionErrorMessage(error: { code?: string; message?: string } | null) {
  const rawCode = error?.code;
  const code = typeof rawCode === 'string' && /^(?:[0-9A-Z]{5}|PGRST\d{3})$/.test(rawCode) ? rawCode : 'SAVE-ERROR';
  const reason = code === '42501' ? 'The database refused permission to save this form.'
    : ['23502', '23514', '22P02'].includes(code) ? 'The database rejected a required form value.'
    : code === '23505' ? 'A record with the same unique details already exists.'
    : ['42703', '42P01', '42883', 'PGRST204', 'PGRST205'].includes(code) ? 'The app and database setup do not match.'
    : code === 'PGRST116' ? 'The app could not confirm the saved record.'
    : /fetch|network|load failed/i.test(error?.message || '') ? 'The connection to the database was interrupted.'
    : 'The database did not confirm the save.';
  return `Submission could not be completed. ${reason}\n\nCode: ${code}\nPlease show this message to staff. Keep this form open and avoid repeated submissions until staff checks it.`;
}
