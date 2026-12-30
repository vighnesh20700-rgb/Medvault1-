import { SPECIALTIES } from '../data/config';
import type { GuideItem } from '../types';

export interface SpecialtyBreakdownRow {
  id: string;
  short: string;
  emergency: number;
  core: number;
  unclassified: number;
  total: number;
  grad: string;
}

export interface UploadTimelinePoint {
  dateKey: string;
  label: string;
  emergency: number;
  core: number;
  unclassified: number;
  count: number;
}

export interface LibraryStats {
  totalGuides: number;
  specialtyCount: number;
  emergencyGuides: number;
  coreGuides: number;
  classifiedCount: number;
  emergencyPercent: number;
  corePercent: number;
  savedCount: number;
  savedPercent: number;
}

export function computeSpecialtyBreakdown(files: GuideItem[]): SpecialtyBreakdownRow[] {
  const map = new Map<string, SpecialtyBreakdownRow>();

  for (const s of SPECIALTIES) {
    map.set(s.id, {
      id: s.id,
      short: s.short,
      emergency: 0,
      core: 0,
      unclassified: 0,
      total: 0,
      grad: s.grad,
    });
  }

  for (const file of files) {
    let existing = map.get(file.specialty);
    if (!existing) {
      existing = {
        id: file.specialty,
        short: file.specialty,
        emergency: 0,
        core: 0,
        unclassified: 0,
        total: 0,
        grad: 'from-slate-500 to-slate-600',
      };
      map.set(file.specialty, existing);
    }
    if (file.aiTier === 'Emergency') {
      existing.emergency += 1;
    } else if (file.aiTier === 'Core') {
      existing.core += 1;
    } else {
      existing.unclassified += 1;
    }
    existing.total += 1;
  }

  return Array.from(map.values())
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total || a.short.localeCompare(b.short));
}

export function computeUploadTimeline(files: GuideItem[]): UploadTimelinePoint[] {
  const buckets = new Map<
    string,
    { label: string; emergency: number; core: number; unclassified: number; count: number }
  >();

  for (const file of files) {
    const d = new Date(file.createdTime);
    if (Number.isNaN(d.getTime())) continue;
    const dateKey = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(
      d.getUTCDate()
    ).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
    const entry = buckets.get(dateKey) ?? {
      label,
      emergency: 0,
      core: 0,
      unclassified: 0,
      count: 0,
    };
    if (file.aiTier === 'Emergency') {
      entry.emergency += 1;
    } else if (file.aiTier === 'Core') {
      entry.core += 1;
    } else {
      entry.unclassified += 1;
    }
    entry.count += 1;
    buckets.set(dateKey, entry);
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateKey, value]) => ({
      dateKey,
      ...value,
    }));
}

export function computeLibraryStats(files: GuideItem[], savedCount: number): LibraryStats {
  const totalGuides = files.length;
  let emergencyGuides = 0;
  let coreGuides = 0;

  for (const f of files) {
    if (f.aiTier === 'Emergency') emergencyGuides += 1;
    else if (f.aiTier === 'Core') coreGuides += 1;
  }

  const classifiedCount = emergencyGuides + coreGuides;
  const clampedSaved = Math.min(Math.max(0, savedCount), totalGuides);

  return {
    totalGuides,
    specialtyCount: SPECIALTIES.length,
    emergencyGuides,
    coreGuides,
    classifiedCount,
    emergencyPercent: classifiedCount ? Math.round((emergencyGuides / classifiedCount) * 100) : 0,
    corePercent: classifiedCount ? Math.round((coreGuides / classifiedCount) * 100) : 0,
    savedCount: clampedSaved,
    savedPercent: totalGuides ? Math.round((clampedSaved / totalGuides) * 100) : 0,
  };
}
