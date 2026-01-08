import { Request, Response } from "express";
import { EnquiryModel } from "../models/enquiry.model";

export const createEnquiry = async (req: Request, res: Response) => {
  const enquiry = await EnquiryModel.create(req.body);
  res.status(201).json(enquiry);
};

export const getAllEnquiries = async (_req: Request, res: Response) => {
  const enquiries = await EnquiryModel.find().sort({ createdAt: -1 });
  res.status(200).json(enquiries);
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
