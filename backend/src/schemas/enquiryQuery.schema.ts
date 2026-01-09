import { z } from "zod";

export const enquiryQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .refine((val) => val >= 1, { message: "Page must be at least 1" }),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .refine((val) => val >= 1 && val <= 50, { 
      message: "Limit must be between 1 and 50" 
    }),
  search: z.string().optional().default("")
});

export type EnquiryQueryInput = z.infer<typeof enquiryQuerySchema>;