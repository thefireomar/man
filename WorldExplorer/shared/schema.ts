import { z } from "zod";

export const locationSchema = z.object({
  id: z.string(),
  nameAr: z.string(),
  nameEn: z.string(),
  descriptionAr: z.string().optional(),
  descriptionEn: z.string().optional(),
  coordinates: z.tuple([z.number(), z.number()]),
  zoom: z.number().min(1).max(18),
  type: z.enum(['country', 'city', 'landmark'])
});

export type Location = z.infer<typeof locationSchema>;

export const locations: Location[] = [
  {
    id: 'saudi-arabia',
    nameAr: 'المملكة العربية السعودية',
    nameEn: 'Kingdom of Saudi Arabia',
    descriptionAr: 'المملكة العربية السعودية - قلب الشرق الأوسط',
    descriptionEn: 'The Kingdom of Saudi Arabia - Heart of the Middle East',
    coordinates: [24.7136, 46.6753],
    zoom: 6,
    type: 'country'
  },
  {
    id: 'al-jubail',
    nameAr: 'الجبيل',
    nameEn: 'Al Jubail',
    descriptionAr: 'مدينة صناعية في المنطقة الشرقية',
    descriptionEn: 'Industrial city in the Eastern Province',
    coordinates: [27.0173, 49.6570],
    zoom: 12,
    type: 'city'
  },
  {
    id: 'al-tawiya-tower',
    nameAr: 'برج الطوية',
    nameEn: 'Al-Tawiya Tower',
    descriptionAr: 'برج أثري تاريخي في الجبيل',
    descriptionEn: 'Historic archaeological tower in Al Jubail',
    coordinates: [27.0093, 49.6520],
    zoom: 16,
    type: 'landmark'
  }
];

locations.forEach((loc, index) => {
  const result = locationSchema.safeParse(loc);
  if (!result.success) {
    console.error(`Location validation failed at index ${index}:`, result.error);
  }
});

export const worldView = {
  coordinates: [20, 0] as [number, number],
  zoom: 2
};
