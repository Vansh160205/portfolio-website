import mongoose, { Schema } from "mongoose";
import { Enquiry } from "../types/enquiry";

const enquirySchema = new Schema<Enquiry>(
  {
    clientName: {
      type: String,
      required: true,
      trim: true
    },
    projectName: {
      type: String,
      required: true,
      trim: true
    },
    phoneNumber: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    budget: {
      type: Number,
      required: true
    },
    relevantLinks: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

export const EnquiryModel = mongoose.model<Enquiry>(
  "Enquiry",
  enquirySchema
);
