import { Router } from "express";
import {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry
} from "../controllers/enquiry.controller";
import { validate } from "../middleware/validate";
import { enquirySchema } from "../schemas/enquiry.schema";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/", validate(enquirySchema), createEnquiry);

router.use(requireAuth);
router.get("/", getEnquiries);
router.get("/:id", getEnquiryById);
router.put("/:id", validate(enquirySchema), updateEnquiry);
router.delete("/:id", deleteEnquiry);

export default router;
