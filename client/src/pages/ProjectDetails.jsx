import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [donationAmount, setDonationAmount] = useState("");
    const [donorName, setDonorName] = useState("");
    const [donations, setDonations] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const projectRes = await api.get(`/projects/${id}`);
                setProject(projectRes.data);
                const donationsRes = await api.get(`/donations/${id}`);
                setDonations(donationsRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [id]);

    const handleDonate = async (e) => {
        e.preventDefault();
        if (!donationAmount || !donorName) return;

        try {
            await api.post(`/donate/${id}`, {
                donorName,
                amount: Number(donationAmount),
            });
            // Refresh data
            const projectRes = await api.get(`/projects/${id}`);
            setProject(projectRes.data);
            const donationsRes = await api.get(`/donations/${id}`);
            setDonations(donationsRes.data);

            setDonationAmount("");
            setDonorName("");
            alert("Donation successful!");
        } catch (err) {
            console.error(err);
            alert("Donation failed");
        }
    };

    if (!project) return <div className="text-center py-10 text-white">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-secondary rounded-xl shadow-xl overflow-hidden mb-8 border border-gray-700">
                <div className="p-8">
                    <h1 className="text-3xl font-bold text-text mb-4">{project.title}</h1>
                    <p className="text-text-muted text-lg mb-6">{project.description}</p>

                    <div className="bg-gray-800 p-6 rounded-lg mb-8 border border-gray-700">
                        <div className="flex justify-between text-lg font-medium text-white mb-2">
                            <span>Raised: ${project.currentAmount}</span>
                            <span>Goal: ${project.goalAmount}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-4 mb-2">
                            <div
                                className="bg-accent h-4 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min((project.currentAmount / project.goalAmount) * 100, 100)}%` }}
                            ></div>
                        </div>
                        <p className="text-right text-sm text-gray-400">
                            {Math.round((project.currentAmount / project.goalAmount) * 100)}% Funded
                        </p>
                    </div>

                    <div className="border-t border-gray-700 pt-8">
                        <h2 className="text-2xl font-bold mb-4 text-text">Make a Donation</h2>
                        <form onSubmit={handleDonate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300">Name</label>
                                <input
                                    type="text"
                                    value={donorName}
                                    onChange={(e) => setDonorName(e.target.value)}
                                    className="mt-1 block w-full rounded-md bg-primary border-gray-600 text-white shadow-sm focus:border-accent focus:ring-accent p-2 border"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300">Amount ($)</label>
                                <input
                                    type="number"
                                    value={donationAmount}
                                    onChange={(e) => setDonationAmount(e.target.value)}
                                    className="mt-1 block w-full rounded-md bg-primary border-gray-600 text-white shadow-sm focus:border-accent focus:ring-accent p-2 border"
                                    min="1"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-accent text-white py-3 rounded-md font-semibold hover:bg-accent-hover transition-colors"
                            >
                                Donate Now
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className="bg-secondary rounded-xl shadow-lg p-6 border border-gray-700">
                <h2 className="text-2xl font-bold mb-4 text-text">Recent Donations</h2>
                <div className="space-y-4">
                    {donations.map((d) => (
                        <div key={d._id} className="flex justify-between items-center border-b border-gray-700 pb-4 last:border-0 last:pb-0">
                            <div>
                                <p className="font-semibold text-gray-200">{d.donorName}</p>
                                <p className="text-sm text-gray-400">{new Date(d.date).toLocaleDateString()}</p>
                            </div>
                            <span className="font-bold text-accent">+${d.amount}</span>
                        </div>
                    ))}
                    {donations.length === 0 && <p className="text-gray-500 text-center">No donations yet.</p>}
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
