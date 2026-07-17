import { z } from 'zod';

export const ActivitySchema = z.object({
  id: z.string(),
  time: z.string().default(''),
  place: z.string().default(''),
  description: z.string().default(''),
  cost: z.string().default(''),
  tips: z.string().default('')
});

export const DaySchema = z.object({
  day: z.number(),
  title: z.string().default(''),
  activities: z.array(ActivitySchema).default([])
});

export const TripSchema = z.object({
  tripName: z.string().default(''),
  destination: z.string().default(''),
  duration: z.string().default(''),
  estimatedBudget: z.string().default(''),
  bestSeason: z.string().default(''),
  tripSummary: z.string().default(''),
  days: z.array(DaySchema).default([]),
  packingChecklist: z.array(z.string()).default([]),
  travelTips: z.array(z.string()).default([])
});
