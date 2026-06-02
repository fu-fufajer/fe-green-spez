import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IconArrowLeft, IconDroplet, IconPlus, IconClockHour4, IconTrash } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";

export default function PlantDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    
    const [plant, setPlant] = useState(null);
    const [wateringLogs, setWateringLogs] = useState([]);
    const [plantUpdates, setPlantUpdates] = useState([]);
    const [loading, setLoading] = useState(true);

    async function fetchAll() {
        try {
            const [plantRes, logsRes, updatesRes] = await Promise.all([
                fetch(`http://localhost:3000/plants/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
                fetch(`http://localhost:3000/watering-logs?plant_id=${id}`, { headers: { Authorization: `Bearer ${token}` } }),
                fetch(`http://localhost:3000/plant-updates?plant_id=${id}`, { headers: { Authorization: `Bearer ${token}` } }),
            ]);

            const plantData = await plantRes.json();
            const logsData = await logsRes.json();
            const updatesData = await updatesRes.json();

            if (!plantRes.ok) throw new Error(plantData.message || "Failed to fetch plant");

            setPlant(plantData.data);
            setWateringLogs(logsData.data);
            setPlantUpdates(updatesData.data);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function logWatering() {
        try {
            const response = await fetch("http://localhost:3000/watering-logs", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ plant_id: id, watered_at: new Date().toISOString() }),
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.message || "Failed to log watering");

            toast.success("Watering logged!");
            fetchAll();
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    async function deletePlant() {
        if (!confirm("Are you sure want to delete this plant?")) return;
        try {
            const response = await fetch(`http://localhost:3000/plants/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });

            const result = await response.json();
            if (!response.ok) throw new Error(result.message || "Failed to delete plant");

            toast.success("Plant deleted!");
            setTimeout(() => {
                navigate("/");
            }, 800);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    useEffect(() => { fetchAll(); }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F6F8F2] flex items-center justify-center">
                <p className="text-sm text-[#A0B890]">Loading...</p>
            </div>
        );
    }

    return (
        <>
            <Toaster position="top-right" />
            <div className="min-h-screen bg-[#F6F8F2]">
                <div className="max-w-2xl mx-auto px-6 py-10 flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="text-[#7A9E62] hover:text-[#4A7C35] transition-colors">
                            <IconArrowLeft size={20} stroke={1.5} />
                        </button>
                        <h1 className="text-xl font-bold text-[#1E3D10]">{plant?.name}</h1>
                    </div>
                    <div className="bg-white rounded-2xl border border-[#E2EDD6] p-6 flex flex-col gap-4">
                        {plant?.photo ? (
                            <img src={plant.photo} className="w-full h-48 object-cover rounded-xl" />
                        ) : (
                            <div className="w-full h-48 rounded-xl bg-[#F0F5E8] flex items-center justify-center">
                                <IconDroplet size={40} stroke={1.5} color="#B0CC90" />
                            </div>
                        )}
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { label: "Planting Date", value: plant?.planting_date },
                                { label: "Watering Schedule", value: plant?.watering_schedule },
                            ].map((item) => (
                                <div key={item.label} className="bg-[#F6F8F2] rounded-xl p-3">
                                    <p className="text-xs text-[#A0B890] mb-1">{item.label}</p>
                                    <p className="text-sm font-semibold text-[#1E3D10]">{item.value || "-"}</p>
                                </div>
                            ))}
                        </div>
                        {plant?.notes && (
                            <p className="text-sm text-[#7A9E62]">{plant.notes}</p>
                        )}
                        <button onClick={logWatering} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#C2D9A8] text-[#2E5A1E] text-sm font-semibold hover:bg-[#EDF3E6] transition-colors">
                            <IconDroplet size={16} stroke={1.5} />
                            Log Watering
                        </button>
                        <button onClick={deletePlant} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-100 transition-colors">
                            <IconTrash size={16} stroke={1.5} />
                            Delete Plant
                        </button>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h2 className="text-sm font-semibold text-[#1E3D10]">Watering Logs</h2>
                        {wateringLogs.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-[#E2EDD6] p-6 text-center">
                                <p className="text-sm text-[#A0B890]">No watering logs yet.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                {wateringLogs.map((log) => (
                                    <div key={log.id} className="bg-white rounded-2xl border border-[#E2EDD6] px-4 py-3 flex items-center gap-2">
                                        <IconClockHour4 size={16} stroke={1.5} color="#7A9E62" />
                                        <p className="text-sm text-[#1E3D10]">{new Date(log.watered_at).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <h2 className="text-sm font-semibold text-[#1E3D10]">Plant Updates</h2>
                            <button onClick={() => navigate(`/plants/${id}/updates/add`)} className="flex items-center gap-1 text-xs text-[#3A7D2C] font-semibold hover:underline">
                                <IconPlus size={14} stroke={2} />
                                Add Update
                            </button>
                        </div>
                        {plantUpdates.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-[#E2EDD6] p-6 text-center">
                                <p className="text-sm text-[#A0B890]">No updates yet.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                {plantUpdates.map((update) => (
                                    <div key={update.id} className="bg-white rounded-2xl border border-[#E2EDD6] p-4 flex flex-col gap-2">
                                        <p className="text-sm text-[#1E3D10]">{update.notes}</p>
                                        {update.photo && (
                                            <img src={update.photo} className="w-full h-32 object-cover rounded-xl" />
                                        )}
                                        <p className="text-xs text-[#A0B890]">{update.update == 1 ? `${update.update}st update` : update.update == 2 ? `${update.update}nd update` : update.update == 3 ? `${update.update}rd update` : `${update.update}th update`}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}