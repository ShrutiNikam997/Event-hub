import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";

import batchRoutes from "./routes/batch.js";
import workshopRoutes from "./routes/workshops.js";
  
import enrollmentRoutes from "./routes/enrollment.js";
import adminRoutes from "./routes/adminroutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to Local MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Local MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

//routes
app.use("/api/auth", authRoutes);


app.use("/api/workshops", workshopRoutes);

app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/batches", batchRoutes);

app.use("/api/admin",adminRoutes);


// Test Route
app.get("/", (req, res) => {
  res.send("Server is running on Local MongoDB...");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


