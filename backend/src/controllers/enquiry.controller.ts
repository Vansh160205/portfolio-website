import { Request, Response } from "express";
import { EnquiryModel } from "../models/enquiry.model";
import { enquiryQuerySchema } from "../schemas/enquiryQuery.schema";

export const createEnquiry = async (req: Request, res: Response) => {
  const enquiry = await EnquiryModel.create(req.body);
  res.status(201).json(enquiry);
};

export const getEnquiries = async (req: Request, res: Response) => {
  try {
    // Validate query params
    const queryParsed = enquiryQuerySchema.safeParse(req.query);
    
    if (!queryParsed.success) {
      return res.status(400).json({ 
        message: "Invalid query parameters",
        errors: queryParsed.error.flatten().fieldErrors 
      });
    }

    const { page, limit, search } = queryParsed.data;

    // Build search filter
    const filter = search
      ? {
          $or: [
            { clientName: { $regex: search, $options: "i" } },
            { projectName: { $regex: search, $options: "i" } },
            { phoneNumber: { $regex: search, $options: "i" } }
          ]
        }
      : {};

    // Get total count for pagination
    const total = await EnquiryModel.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    // Fetch paginated data
    const data = await EnquiryModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return res.status(200).json({
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    console.error("Get enquiries error:", error);
    return res.status(500).json({ message: "Failed to fetch enquiries" });
  }
};
export const getEnquiryById = async (req: Request, res: Response) => {
  const enquiry = await EnquiryModel.findById(req.params.id);
  if (!enquiry) {
    return res.status(404).json({ message: "Enquiry not found" });
  }
  res.status(200).json(enquiry);
};

export const updateEnquiry = async (req: Request, res: Response) => {
  const enquiry = await EnquiryModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!enquiry) {
    return res.status(404).json({ message: "Enquiry not found" });
  }

  res.status(200).json(enquiry);
};

export const deleteEnquiry = async (req: Request, res: Response) => {
  const enquiry = await EnquiryModel.findByIdAndDelete(req.params.id);

  if (!enquiry) {
    return res.status(404).json({ message: "Enquiry not found" });
  }

  res.status(200).json({ message: "Enquiry deleted successfully" });
};
