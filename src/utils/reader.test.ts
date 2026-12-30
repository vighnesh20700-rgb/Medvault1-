import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildPdfProxyUrl,
  clampPage,
  clampZoom,
  computeFitWidthScale,
  computeOptimalRenderDimensions,
  computeReaderDpr,
  formatPageProgress,
  isPageInRenderWindow,
  isValidDriveFileId,
  parseByteRange,
  parsePageInput,
  rotateNext,
  selectMostVisiblePage,
  shouldRetainCanvas,
  stepZoom,
} from './reader';

test('isValidDriveFileId accepts Drive IDs and rejects unsafe strings', () => {
  assert.equal(isValidDriveFileId('1f_9aN0-m4EH2Qk7v4qKiVB8C6keK_VNw'), true);
  assert.equal(isValidDriveFileId('short'), false);
  assert.equal(isValidDriveFileId('../../etc/passwd'), false);
  assert.equal(isValidDriveFileId('https://evil.example/a.pdf'), false);
  assert.equal(buildPdfProxyUrl('1f_9aN0-m4EH2Qk7v4qKiVB8C6keK_VNw'), '/api/pdf/1f_9aN0-m4EH2Qk7v4qKiVB8C6keK_VNw');
});

test('clampZoom and stepZoom bound zoom cleanly between 50% and 250%', () => {
  assert.equal(clampZoom(0.1), 0.5);
  assert.equal(clampZoom(5), 2.5);
  assert.equal(clampZoom(Number.NaN), 1);
  assert.equal(stepZoom(1, 0.2), 1.2);
  assert.equal(stepZoom(0.5, -0.2), 0.5);
  assert.equal(stepZoom(2.4, 0.2), 2.5);
});

test('clampPage and parsePageInput validate page jumps safely', () => {
  assert.equal(clampPage(0, 12), 1);
  assert.equal(clampPage(99, 12), 12);
  assert.equal(clampPage(4.9, 12), 4);
  assert.equal(parsePageInput('7', 12, 1), 7);
  assert.equal(parsePageInput('abc', 12, 3), 3);
  assert.equal(parsePageInput('', 12, 5), 5);
  assert.equal(parsePageInput('100', 12, 1), 12);
});

test('computeFitWidthScale fits PDF page inside container width', () => {
  const scale = computeFitWidthScale(900, 612, 36);
  assert.equal(scale, 1.41);
  assert.equal(computeFitWidthScale(390, 612, 24), 0.6);
  assert.equal(computeFitWidthScale(800, 0, 32), 1);
});

test('rotateNext cycles 0 -> 90 -> 180 -> 270 -> 0', () => {
  assert.equal(rotateNext(0), 90);
  assert.equal(rotateNext(90), 180);
  assert.equal(rotateNext(180), 270);
  assert.equal(rotateNext(270), 0);
});

test('formatPageProgress returns bounded reading progress percentage', () => {
  assert.equal(formatPageProgress(1, 0), 0);
  assert.equal(formatPageProgress(1, 10), 10);
  assert.equal(formatPageProgress(5, 10), 50);
  assert.equal(formatPageProgress(12, 10), 100);
});

test('computeReaderDpr keeps at least 2x sharpness across 1x, 2x, and 3x displays', () => {
  assert.equal(computeReaderDpr(3, 1), 3);
  assert.equal(computeReaderDpr(2, 1), 2);
  assert.equal(computeReaderDpr(1, 1), 2);
  assert.equal(computeReaderDpr(2, 1.9), 2);
  assert.equal(computeReaderDpr(3, 2.3), 2.25);
  assert.equal(computeReaderDpr(Number.NaN, 1), 2);
});

test('computeOptimalRenderDimensions enforces 1600px minimum backing width and 16 MP ceiling', () => {
  const mobile = computeOptimalRenderDimensions(595, 842, 0.62, 1);
  assert.ok(mobile.targetW >= 1600, `Expected mobile backing width >= 1600, got ${mobile.targetW}`);
  assert.ok(mobile.targetW * mobile.targetH <= 16_000_000);

  const desktop = computeOptimalRenderDimensions(595, 842, 1.47, 2);
  assert.equal(desktop.targetW, Math.round(595 * 1.47 * 2));

  const extreme = computeOptimalRenderDimensions(595, 842, 2.5, 3);
  assert.ok(extreme.targetW * extreme.targetH <= 16_050_000);
});

test('render window and retain hysteresis keep GPU canvas count bounded', () => {
  assert.equal(isPageInRenderWindow(1, 1, 2), true);
  assert.equal(isPageInRenderWindow(3, 1, 2), true);
  assert.equal(isPageInRenderWindow(4, 1, 2), false);
  assert.equal(shouldRetainCanvas(5, 1, 4), true);
  assert.equal(shouldRetainCanvas(6, 1, 4), false);
  assert.equal(isPageInRenderWindow(0, 1, 2), false);
});

test('parseByteRange handles open, bounded, suffix, and invalid byte ranges', () => {
  assert.deepEqual(parseByteRange('bytes=0-99', 1000), { start: 0, end: 99 });
  assert.deepEqual(parseByteRange('bytes=500-', 1000), { start: 500, end: 999 });
  assert.deepEqual(parseByteRange('bytes=-200', 1000), { start: 800, end: 999 });
  assert.deepEqual(parseByteRange('bytes=0-5000', 1000), { start: 0, end: 999 });
  assert.equal(parseByteRange('bytes=1000-1200', 1000), 'unsatisfiable');
  assert.equal(parseByteRange('bytes=500-200', 1000), 'unsatisfiable');
  assert.equal(parseByteRange(undefined, 1000), null);
});

test('selectMostVisiblePage picks page with highest visibility ratio', () => {
  const ratios = new Map<number, number>([
    [1, 0.25],
    [2, 0.72],
    [3, 0.15],
  ]);
  assert.equal(selectMostVisiblePage(ratios), 2);
  assert.equal(selectMostVisiblePage(new Map<number, number>()), null);
  assert.equal(selectMostVisiblePage(new Map<number, number>([[3, 0.5], [2, 0.5]])), 2);
});
