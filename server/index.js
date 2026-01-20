import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import projectRoutes from "./routes/projectRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import donationRoutes from "./routes/donationRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", donationRoutes); // donationRoutes handles /donate and /donations

app.get("/", (req, res) => {
  res.send("Crowdfunding API Running");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
