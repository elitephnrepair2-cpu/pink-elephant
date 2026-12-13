// Archive only selected visits. Never grant or call DELETE on signed forms.
export async function clearActiveQueue(client: any, ids: string[]) {
  if (!ids.length || ids.length > 200 || new Set(ids).size !== ids.length)
    throw new Error('Select between 1 and 200 different active visits.');
  const { data, error } = await client.rpc('pe_clear_queue', { p_ids: ids });
  if (error) throw new Error('Could not clear the queue. The protected queue-clearing function must be installed and allow approved staff. Refresh before retrying.');
  const cleared = new Set((data || []).map((row: any) => row.id));
  if (cleared.size !== ids.length || ids.some(id => !cleared.has(id)))
    throw new Error('Queue clearing returned an unexpected result. Refresh before retrying.');
  const { data: saved, error: readError } = await client.from('consent_forms').select('id, form_data').in('id', ids);
  if (readError || saved?.length !== ids.length || saved.some((row: any) => row.form_data?.isArchived !== true))
    throw new Error('Could not verify that the saved forms remain in History and are cleared from the queue. Refresh before retrying.');
}
