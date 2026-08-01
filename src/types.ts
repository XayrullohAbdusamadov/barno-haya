export type ServiceCategory = 'all' | 'bespoke' | 'bridal' | 'alterations' | 'restyling' | 'traditional' | 'couture' | string;

export interface GarmentItem {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  image: string;
  span: string; // Tailwind grid span e.g. "col-span-1 md:col-span-2 row-span-2"
  description: string;
  fabric: string;
  craftingTime: string;
  highlights: string[];
  featured?: boolean;
  priceEstimate?: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  category: ServiceCategory;
  price: string;
  turnaround: string;
  description: string;
  includes: string[];
  recommendedFor: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleOrOccasion?: string;
  avatar: string;
  rating: number;
  text: string;
  garmentOrdered: string;
  date?: string;
}

export interface ApprenticeshipDetails {
  title: string;
  subtitle: string;
  nextCohort: string;
  duration: string;
  spotsRemaining?: string | number;
  curriculum: {
    week?: string;
    module: string;
    desc: string;
  }[];
  requirements: string[];
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  fabricPreference: string;
  preferredDate: string;
  measurementsProvided: 'in_studio' | 'self_submitted';
  chest?: string;
  waist?: string;
  hips?: string;
  height?: string;
  notes: string;
  photoRef?: File | string | null;
}

export interface ApprenticeshipApplication {
  fullName: string;
  phone: string;
  email: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  preferredSchedule: 'full_time' | 'part_time' | 'weekend';
  motivation: string;
}

export interface StudioStat {
  label: string;
  value: string;
  numericValue: number;
  suffix: string;
  subtext: string;
}
