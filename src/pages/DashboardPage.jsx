import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { IconLeaf, IconPlus, IconDroplet, IconUserCircle, IconLogout } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";
import { apiFetch } from "../utils/api";

function getUserFromToken() {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        return payload;
    } catch (err) {
        return null;
    }
}

export default function DashboardPage() {
    const navigate = useNavigate();
    const [plants, setPlants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [profileOpen, setProfileOpen] = useState(false);
    const [user] = useState(getUserFromToken());
    const profileRef = useRef(null);

    async function fetchPlants() {
        try {
            const data = await apiFetch("http://localhost:3000/plants", {}, navigate);
            if (!data) return;

            const { response, result } = data;
            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch plants");
            }

            setPlants(result.data);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    }

    useEffect(() => {
        fetchPlants();
    }, []);

    useEffect(() => {
        function handleClickOutside(e) {
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <Toaster position="top-right" />
            <div className="min-h-screen bg-[#F6F8F2]">
                <div className="max-w-4xl mx-auto px-6 py-10">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <IconLeaf size={22} stroke={1.5} color="#4A7C35" />
                            <h1 className="text-xl font-bold text-[#1E3D10]">Green Spez</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => navigate("/plants/add")} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3A7D2C] text-white text-sm font-semibold hover:bg-[#2E6622] transition-colors">
                                <IconPlus size={16} stroke={2} /> Add Plant
                            </button>
                            <div className="relative" ref={profileRef}>
                                <button onClick={() => setProfileOpen(!profileOpen)} className="text-[#7A9E62] hover:text-[#4A7C35] transition-colors">
                                    <IconUserCircle size={32} stroke={1.5} />
                                </button>
                                {profileOpen && (
                                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-[#E2EDD6] shadow-sm p-4 flex flex-col gap-3 z-10">
                                        <div className="flex flex-col gap-0.5">
                                            <p className="text-sm font-semibold text-[#1E3D10]">{user?.username ?? "-"}</p>
                                            <p className="text-xs text-[#A0B890]">{user?.email ?? "-"}</p>
                                        </div>
                                        <hr className="border-[#E2EDD6]" />
                                        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-400 hover:text-red-500 font-medium transition-colors">
                                            <IconLogout size={16} stroke={1.5} /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <h2 className="text-sm font-medium text-[#7A9E62] mb-4">Your Plants</h2>
                    {loading ? (
                        <p className="text-sm text-[#A0B890]">Loading...</p>
                    ) : plants.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-[#E2EDD6] p-10 text-center">
                            <p className="text-sm text-[#A0B890]">No plants yet. Add your first plant!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {plants.map((plant) => (
                                <div key={plant.id} onClick={() => navigate(`/plants/${plant.id}`)} className="bg-white rounded-2xl border border-[#E2EDD6] p-5 cursor-pointer hover:border-[#B8D49A] transition-colors flex flex-col gap-3">

                                    {plant.photo ? (
                                        <img src={plant.photo} alt={plant.name} className="w-full h-32 object-cover rounded-xl" />
                                    ) : (
                                        <div className="w-full h-32 rounded-xl bg-[#F0F5E8] flex items-center justify-center">
                                            <IconLeaf size={32} stroke={1.5} color="#B0CC90" />
                                        </div>
                                    )}
                                    <div className="flex flex-col gap-1">
                                        <p className="text-sm font-semibold text-[#1E3D10]">{plant.name}</p>
                                        <p className="text-xs text-[#A0B890]">Planted on {plant.planting_date}</p>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-[#7A9E62]">
                                        <IconDroplet size={14} stroke={1.5} />
                                        <span>{plant.watering_schedule}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}