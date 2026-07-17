import { z } from 'zod';

export const ActivitySchema = z.object({
  id: z.string(),
  time: z.string().catch(''),
  place: z.string().catch(''),
  description: z.string().catch(''),
  cost: z.string().catch(''),
  tips: z.string().catch('')
});

export const DaySchema = z.object({
  day: z.number(),
  title: z.string().catch(''),
  activities: z.array(ActivitySchema).catch([])
});

export const TripSchema = z.object({
  tripName: z.string().catch('Trip Itinerary'),
  destination: z.string().catch('Unknown Destination'),
  duration: z.string().catch('N/A'),
  estimatedBudget: z.string().catch('N/A'),
  bestSeason: z.string().catch('N/A'),
  tripSummary: z.string().catch('No summary provided.'),
  days: z.array(DaySchema).catch([]),
  packingChecklist: z.array(z.string()).catch([]),
  travelTips: z.array(z.string()).catch([])
});
