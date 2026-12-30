import assert from 'node:assert/strict';
import test from 'node:test';
import { getCaptureShortcutReason } from './screenShield';

test('getCaptureShortcutReason detects PrintScreen and OS screenshot shortcuts', () => {
  assert.equal(getCaptureShortcutReason({ key: 'PrintScreen' }), 'screenshot');
  assert.equal(getCaptureShortcutReason({ key: 'Meta', code: 'PrintScreen' }), 'screenshot');
  assert.equal(
    getCaptureShortcutReason({ key: '4', metaKey: true, shiftKey: true }),
    'screenshot'
  );
  assert.equal(
    getCaptureShortcutReason({ key: 's', ctrlKey: true, shiftKey: true }),
    'screenshot'
  );
});

test('getCaptureShortcutReason detects print, save, and view source shortcuts', () => {
  assert.equal(getCaptureShortcutReason({ key: 'p', ctrlKey: true }), 'print');
  assert.equal(getCaptureShortcutReason({ key: 'p', metaKey: true }), 'print');
  assert.equal(getCaptureShortcutReason({ key: 's', ctrlKey: true }), 'save');
  assert.equal(getCaptureShortcutReason({ key: 'u', ctrlKey: true }), 'source');
});

test('getCaptureShortcutReason ignores normal reading and navigation shortcuts', () => {
  assert.equal(getCaptureShortcutReason({ key: 'ArrowRight' }), null);
  assert.equal(getCaptureShortcutReason({ key: 's' }), null);
  assert.equal(getCaptureShortcutReason({ key: 'f' }), null);
  assert.equal(getCaptureShortcutReason({ key: 'c', ctrlKey: true }), null);
});
