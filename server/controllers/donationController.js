import Donation from "../models/Donation.js";
import Project from "../models/Project.js";

export const donate = async (req, res) => {
    try {
        const { projectId } = req.params;
        const { donorName, amount } = req.body;

        const donation = new Donation({ projectId, donorName, amount });
        await donation.save();

        // Update Project currentAmount
        const project = await Project.findById(projectId);
        project.currentAmount += Number(amount);
        await project.save();

        res.status(201).json(donation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getDonations = async (req, res) => {
    try {
        const { projectId } = req.params;
        const donations = await Donation.find({ projectId }).sort({ date: -1 });
        res.json(donations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
