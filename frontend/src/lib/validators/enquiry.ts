import { z } from "zod";

export const enquiryFormSchema = z.object({
  clientName: z.string().min(2, "Client name must be at least 2 characters"),
  projectName: z.string().min(2, "Project name must be at least 2 characters"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  budget: z.number().positive("Budget must be a positive number"),
  relevantLinks: z.string().optional()
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;