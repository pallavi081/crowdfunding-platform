import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const Home = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const { data } = await api.get("/projects");
                setProjects(data);
            } catch (err) {
                console.error("Failed to fetch projects", err);
            }
        };
        fetchProjects();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-text mb-8">Featured Projects</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div key={project._id} className="bg-secondary rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-700">
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-text mb-2">{project.title}</h3>
                            <p className="text-text-muted mb-4 line-clamp-3">{project.description}</p>

                            <div className="mb-4">
                                <div className="flex justify-between text-sm text-text-muted mb-1">
                                    <span>Raised: ${project.currentAmount}</span>
                                    <span>Goal: ${project.goalAmount}</span>
                                </div>
                                <div className="w-full bg-gray-700 rounded-full h-2.5">
                                    <div
                                        className="bg-accent h-2.5 rounded-full"
                                        style={{ width: `${Math.min((project.currentAmount / project.goalAmount) * 100, 100)}%` }}
                                    ></div>
                                </div>
                            </div>

                            <Link
                                to={`/projects/${project._id}`}
                                className="block w-full text-center bg-accent text-white py-2 rounded-md hover:bg-accent-hover transition-colors font-semibold"
                            >
                                View Project
                            </Link>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <p className="text-text-muted col-span-full text-center py-10">No projects found. Be the first to start one!</p>
                )}
            </div>
        </div>
    );
};

export default Home;
