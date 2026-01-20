import express from "express";
import { donate, getDonations } from "../controllers/donationController.js";

const router = express.Router();

// POST /api/donate/:projectId
router.post("/donate/:projectId", donate);

// GET /api/donations/:projectId
router.get("/donations/:projectId", getDonations);

export default router;
