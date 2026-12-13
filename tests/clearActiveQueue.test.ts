import test from 'node:test';
import assert from 'node:assert/strict';
import { clearActiveQueue } from '../src/clearActiveQueue.ts';

test('clears only the selected IDs using the preservation RPC and verifies retained rows', async () => {
  const calls: any[] = [];
  const client = {
    rpc: async (name: string, params: any) => { calls.push([name, params]); return { data: [{ id: 'one' }] }; },
    from: (table: string) => { calls.push(table); return { select: () => ({ in: async (_: string, ids: string[]) => {
      assert.deepEqual(ids, ['one']);
      return { data: [{ id: 'one', form_data: { isArchived: true, signature: 'saved' } }] };
    } }) }; },
  };
  await clearActiveQueue(client, ['one']);
  assert.deepEqual(calls, [['pe_clear_queue', { p_ids: ['one'] }], 'consent_forms']);
});

test('empty, duplicate, and oversized selections never call the database', async () => {
  for (const ids of [[], ['one', 'one'], Array.from({ length: 201 }, (_, i) => String(i))])
    await assert.rejects(clearActiveQueue({}, ids), /Select between/);
});

test('permission failures and partial RPC results cannot report success', async () => {
  for (const result of [{ error: { message: 'permission denied' } }, { data: [] }])
    await assert.rejects(clearActiveQueue({ rpc: async () => result }, ['one']), /Could not clear|unexpected result/);
});

test('missing retained records, read failures, and still-active visits cannot report success', async () => {
  for (const result of [{ data: [] }, { error: {} }, { data: [{ id: 'one', form_data: { isArchived: false } }] }]) {
    const client = { rpc: async () => ({ data: [{ id: 'one' }] }), from: () => ({ select: () => ({ in: async () => result }) }) };
    await assert.rejects(clearActiveQueue(client, ['one']), /Could not verify/);
  }
});
