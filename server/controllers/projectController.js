import Project from "../models/Project.js";

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().populate("creator", "name");
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id).populate("creator", "name");
        if (!project) return res.status(404).json({ error: "Project not found" });
        res.json(project);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const project = new Project(req.body);
        await project.save();
        res.status(201).json(project);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { updateText } = req.body;
        const project = await Project.findById(id);
        if (!project) return res.status(404).json({ error: "Project not found" });

        project.updates.push({ text: updateText });
        await project.save();
        res.json(project);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}
