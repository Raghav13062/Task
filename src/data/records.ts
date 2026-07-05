 

import { RECORD_TYPES } from '@/services/records/types';

export interface RawRecord {
  id: string;
  type: string;
  title: string;
  date: string;  
  provider: string;
  tags: string;  
  attachment_kind: string; 
  attachment_name: string;
  notes: string;
}

export const RECORD_COUNT = 10000;

 const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
 
const TITLES: Record<string, string[]> = {
  'Lab Report': ['CBC Report', 'Lipid Panel', 'Thyroid Profile', 'Vitamin D Test', 'HbA1c'],
  Prescription: ['Ashwagandha course', 'Triphala regimen', 'Immunity kit', 'Digestive care'],
  Consultation: ['General consultation', 'Follow-up visit', 'Diet review', 'Stress management'],
  Vaccination: ['Flu Shot', 'COVID Booster', 'Hepatitis B', 'Tetanus'],
  Allergy: ['Penicillin allergy', 'Pollen allergy', 'Lactose intolerance', 'Dust allergy'],
};
const PROVIDERS = ['Amrutam Clinic', 'Dr. Meera Nair', 'Dr. Rohan Rao', 'City Diagnostics', 'Dr. Aditi Joshi'];
const TAG_POOL = ['routine', 'follow-up', 'diabetes', 'thyroid', 'vitamin-d', 'bp', 'cholesterol', 'covid', 'fever'];

const THREE_YEARS_MS = 1095 * 24 * 60 * 60 * 1000;

const pick = <T>(arr: T[], r: number): T => arr[Math.floor(r * arr.length)];

const buildOne = (i: number, now: number): RawRecord => {
  const r = rng(i + 1);
  const type = pick(RECORD_TYPES, r());
  const hasAttachment = r() > 0.4;
  const kind = hasAttachment ? (r() > 0.5 ? 'pdf' : 'image') : '';

  const tagCount = 1 + Math.floor(r() * 2);
  const tags = Array.from({ length: tagCount }, () => pick(TAG_POOL, r()));

  return {
    id: `rec_${i}`,
    type,
    title: pick(TITLES[type], r()),
    date: new Date(now - Math.floor(r() * THREE_YEARS_MS)).toISOString(),
    provider: pick(PROVIDERS, r()),
    tags: Array.from(new Set(tags)).join(','),
    attachment_kind: kind,
    attachment_name: kind ? `${type.replace(/\s+/g, '_').toLowerCase()}_${i}.${kind === 'pdf' ? 'pdf' : 'jpg'}` : '',
    notes: 'Auto-generated record for demo purposes.',
  };
};

let cache: RawRecord[] | null = null;

export const getRawRecords = (): RawRecord[] => {
  if (!cache) {
    const now = Date.now();
    cache = Array.from({ length: RECORD_COUNT }, (_, i) => buildOne(i, now));
  }
  return cache;
};
