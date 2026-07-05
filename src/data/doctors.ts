 

import { SPECIALTIES } from '@/services/consultation/types';

export interface RawDoctor {
  id: string;
  full_name: string;
  specialty: string;
  gender: string;
  experience_years: number;
  rating: number;
  reviews: number;
  fee_inr: string;
  city: string;
  languages: string; 
}

export const DOCTOR_COUNT = 5000;

const rng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
 

const FIRST = [
  'Aarav', 'Vivaan', 'Ananya', 'Diya', 'Ishaan', 'Kavya', 'Rohan', 'Meera',
  'Arjun', 'Saanvi', 'Kabir', 'Aditi', 'Nikhil', 'Priya', 'Dev', 'Riya',
  'Ayush', 'Neha', 'Karan', 'Pooja',
];
const LAST = [
  'Sharma', 'Verma', 'Iyer', 'Nair', 'Reddy', 'Gupta', 'Menon', 'Rao',
  'Joshi', 'Desai', 'Bhat', 'Chopra', 'Malhotra', 'Pillai', 'Kulkarni',
];
const CITIES = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai', 'Jaipur',
  'Ahmedabad', 'Kolkata', 'Kochi',
];
const LANGS = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam'];

const pick = <T>(arr: T[], r: number): T => arr[Math.floor(r * arr.length)];

const buildOne = (i: number): RawDoctor => {
  const r = rng(i + 1);
  const gender = r() > 0.5 ? 'male' : 'female';
  const langCount = 1 + Math.floor(r() * 3);
  const langs = Array.from({ length: langCount }, () => pick(LANGS, r()));

  return {
    id: `doc_${i}`,
    full_name: `Dr. ${pick(FIRST, r())} ${pick(LAST, r())}`,
    specialty: pick(SPECIALTIES, r()),
    gender,
    experience_years: 1 + Math.floor(r() * 30),
    rating: Math.round((3 + r() * 2) * 10) / 10,  
    reviews: Math.floor(r() * 2000),
    fee_inr: String(200 + Math.floor(r() * 18) * 50),  
    city: pick(CITIES, r()),
    languages: Array.from(new Set(langs)).join(','),
  };
};

let cache: RawDoctor[] | null = null;

 export const getRawDoctors = (): RawDoctor[] => {
  if (!cache) {
    cache = Array.from({ length: DOCTOR_COUNT }, (_, i) => buildOne(i));
  }
  return cache;
};
