import { TripSchema } from '../schemas/tripSchema';

/**
 * Validates a travel itinerary JSON object against the Zod TripSchema.
 * Throws a detailed ValidationError if it fails, which our debug panel can inspect.
 */
export function validateTripResponse(data) {
  if (!data) {
    throw new Error('No data received to parse.');
  }

  const result = TripSchema.safeParse(data);
  if (!result.success) {
    console.error('Zod Schema Validation Failure:', result.error);
    const validationError = new Error('AI returned an invalid itinerary format.');
    validationError.name = 'ValidationError';
    validationError.details = result.error.format();
    throw validationError;
  }

  return result.data;
}
