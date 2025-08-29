// Skema validasi Zod untuk User.
// =================================================================
import { z } from 'zod';
export const transferPointsSchema = z.object({ body: z.object({ recipientEmail: z.string().email(), amount: z.number().int().positive() }) });