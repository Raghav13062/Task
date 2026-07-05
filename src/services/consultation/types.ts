 

export type Specialty =
  | 'Panchakarma'
  | 'General'
  | 'Skin & Hair'
  | 'Digestive'
  | "Women's Health"
  | 'Joint & Bone'
  | 'Stress & Sleep'
  | 'Immunity';

export const SPECIALTIES: Specialty[] = [
  'Panchakarma',
  'General',
  'Skin & Hair',
  'Digestive',
  "Women's Health",
  'Joint & Bone',
  'Stress & Sleep',
  'Immunity',
];

export type Gender = 'male' | 'female';

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  gender: Gender;
  experienceYears: number;
  rating: number; 
  reviewCount: number;
  feeInr: number;
  city: string;
  languages: string[];
}

export interface Slot {
  id: string;
  doctorId: string;
  startsAt: string;
  durationMins: number;
  isBooked: boolean;
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';

export interface Booking {
  id: string;
  doctorId: string;
  slotId: string;
  startsAt: string; 
  status: BookingStatus;
  createdAt: string;
}

export type DoctorSort = 'rating' | 'feeAsc' | 'feeDesc' | 'experience';
export interface DoctorFilters {
  search: string;
  specialty: Specialty | null;
  gender: Gender | null;
  minRating: number; 
  sort: DoctorSort;
}

export const defaultDoctorFilters: DoctorFilters = {
  search: '',
  specialty: null,
  gender: null,
  minRating: 0,
  sort: 'rating',
};

export interface DoctorQuery extends DoctorFilters {
  cursor: number; 
  limit: number;
}

export type { Page } from '@/services/core/pagination';
