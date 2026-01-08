import { z } from "zod";

export const enquirySchema = z.object({
  clientName: z.string().min(2, "Client name is required"),
  projectName: z.string().min(2, "Project name is required"),
  phoneNumber: z.string().min(10, "Invalid phone number"),
  description: z.string().min(10, "Description is too short"),
  budget: z.number().positive("Budget must be greater than 0"),
  relevantLinks: z.array(z.string().url()).optional()
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
