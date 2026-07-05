 

import { RawDoctor } from '@/data/doctors';
import { Doctor, Gender, Specialty, SPECIALTIES } from './types';

const isSpecialty = (v: string): v is Specialty =>
  (SPECIALTIES as string[]).includes(v);

const isGender = (v: string): v is Gender => v === 'male' || v === 'female';

export const mapDoctor = (raw: RawDoctor): Doctor | null => {
  const fee = Number(raw.fee_inr);

  if (!raw.id || !raw.full_name.trim() || !isSpecialty(raw.specialty)) {
    return null;
  }
  if (!isGender(raw.gender) || Number.isNaN(fee)) {
    return null;
  }

  return {
    id: raw.id,
    name: raw.full_name.trim(),
    specialty: raw.specialty,
    gender: raw.gender,
    experienceYears: raw.experience_years,
    rating: raw.rating,
    reviewCount: raw.reviews,
    feeInr: fee,
    city: raw.city,
    languages: raw.languages ? raw.languages.split(',').filter(Boolean) : [],
  };
};

 export const mapDoctors = (rows: RawDoctor[]): Doctor[] =>
  rows.map(mapDoctor).filter((d): d is Doctor => d !== null);
