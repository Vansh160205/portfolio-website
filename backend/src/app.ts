import express from "express";
import cors from "cors";
import enquiryRoutes from "./routes/enquiry.routes";

const app = express();

app.use(cors());
app.use(express.json());

import authRoutes from "./routes/auth.routes";

app.use("/api/auth", authRoutes);


app.use("/api/enquiries", enquiryRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK" });
});

export default app;
