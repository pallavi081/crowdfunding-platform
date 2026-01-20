import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const CreateProject = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        goalAmount: "",
    });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post("/projects/create", {
                ...formData,
                creator: "60d0fe4f5311236168a109ca"
            });
            navigate(`/projects/${data._id}`);
        } catch (err) {
            console.error(err);
            alert("Failed to create project");
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-text mb-8">Start a Campaign</h1>
            <form onSubmit={handleSubmit} className="bg-secondary p-8 rounded-xl shadow-lg border border-gray-700 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-300">Project Title</label>
                    <input
                        type="text"
                        className="mt-1 block w-full rounded-md bg-gray-800 border-gray-600 text-white shadow-sm focus:border-accent focus:ring-accent p-2 border"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Description</label>
                    <textarea
                        rows="4"
                        className="mt-1 block w-full rounded-md bg-gray-800 border-gray-600 text-white shadow-sm focus:border-accent focus:ring-accent p-2 border"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Goal Amount ($)</label>
                    <input
                        type="number"
                        className="mt-1 block w-full rounded-md bg-gray-800 border-gray-600 text-white shadow-sm focus:border-accent focus:ring-accent p-2 border"
                        value={formData.goalAmount}
                        onChange={(e) => setFormData({ ...formData, goalAmount: e.target.value })}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-accent text-white py-3 rounded-md font-semibold hover:bg-accent-hover transition-colors"
                >
                    Create Project
                </button>
            </form>
        </div>
    );
};

export default CreateProject;
