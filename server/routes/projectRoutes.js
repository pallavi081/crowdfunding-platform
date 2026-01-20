import express from "express";
import { getProjects, getProject, createProject, updateProject } from "../controllers/projectController.js";

const router = express.Router();

router.get("/", getProjects);
router.get("/:id", getProject);
router.post("/create", createProject);
router.post("/:id/update", updateProject);

export default router;
