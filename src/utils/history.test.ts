import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSavedPageForGuide,
  sanitizeReadingHistory,
  upsertReadingHistory,
} from './history';

test('upsertReadingHistory moves revisited guide to front and clamps pages', () => {
  const initial = [
    { id: 'a', lastPage: 2, numPages: 10, openedAt: 100 },
    { id: 'b', lastPage: 4, numPages: 8, openedAt: 200 },
  ];
  const next = upsertReadingHistory(initial, {
    id: 'a',
    lastPage: 20,
    numPages: 10,
    openedAt: 300,
  });
  assert.equal(next.length, 2);
  assert.equal(next[0].id, 'a');
  assert.equal(next[0].lastPage, 10);
  assert.equal(next[1].id, 'b');
});

test('upsertReadingHistory caps entries at 6 most recent', () => {
  let list = [] as ReturnType<typeof upsertReadingHistory>;
  for (let i = 1; i <= 8; i++) {
    list = upsertReadingHistory(list, { id: `g${i}`, lastPage: i, numPages: 12, openedAt: i * 10 });
  }
  assert.equal(list.length, 6);
  assert.equal(list[0].id, 'g8');
  assert.equal(list[5].id, 'g3');
});

test('sanitizeReadingHistory filters invalid records and getSavedPageForGuide returns saved page', () => {
  const cleaned = sanitizeReadingHistory([
    null,
    { id: '', lastPage: 3, numPages: 10, openedAt: 50 },
    { id: 'x', lastPage: 5, numPages: 12, openedAt: 100 },
    { id: 'x', lastPage: 9, numPages: 12, openedAt: 200 },
    { id: 'y', lastPage: 2, numPages: 6, openedAt: 300 },
  ]);
  assert.equal(cleaned.length, 2);
  assert.equal(cleaned[0].id, 'y');
  assert.equal(cleaned[1].id, 'x');
  assert.equal(getSavedPageForGuide(cleaned, 'x'), 5);
  assert.equal(getSavedPageForGuide(cleaned, 'missing'), 1);
});
