import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IconArrowLeft } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";

export default function AddPlantPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        planting_date: "",
        watering_schedule: "",
        notes: "",
        photo: null,
    });

    async function sendAddPlantRequest() {
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("planting_date", form.planting_date);
            formData.append("watering_schedule", form.watering_schedule);
            formData.append("notes", form.notes);

            if (form.photo) {
                formData.append("photo", form.photo);
            }

            const response = await fetch("http://localhost:3000/plants",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Failed to add plant"
                );
            }

            toast.success("Plant added!");
            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    async function submitForm(e) {
        e.preventDefault();

        if (!form.name.trim() || !form.planting_date.trim() || !form.watering_schedule.trim()) {
            toast.error("Name, planting date, and watering schedule are required");
            return;
        }

        if (!form.photo) {
            toast.error("Photo is required");
            return;
        }

        await sendAddPlantRequest();
    }

    return (
        <>
            <Toaster position="top-right" />
            <div className="min-h-screen bg-[#F6F8F2] flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-sm border border-[#E2EDD6] p-10 w-full max-w-sm flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="text-[#7A9E62] hover:text-[#4A7C35] transition-colors">
                            <IconArrowLeft size={20} stroke={1.5} />
                        </button>
                        <h1 className="text-xl font-bold text-[#1E3D10]">Add Plant</h1>
                    </div>
                    <form onSubmit={submitForm} className="flex flex-col gap-3">
                        {[
                            { label: "Plant Name", key: "name", type: "text", placeholder: "e.g. Monstera" },
                            { label: "Planting Date", key: "planting_date", type: "date", placeholder: "" },
                            { label: "Watering Schedule", key: "watering_schedule", type: "text", placeholder: "e.g. Every 2 days" },
                        ].map((field) => (
                            <div key={field.key} className="flex flex-col gap-1">
                                <label className="text-xs font-medium text-[#4A6A35]">{field.label}</label>
                                <input type={field.type} placeholder={field.placeholder} value={form[field.key]} onChange={(e) => setForm({ ...form, [field.key]: e.target.value })} className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors"/>
                            </div>
                        ))}
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">Notes</label>
                            <textarea type="text" placeholder="Additional notes about your plant..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={4} className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors resize-none"/>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Photo
                            </label>
                            <input type="file" accept="image/*" onChange={(e) =>
                                setForm({
                                    ...form,
                                    photo: e.target.files[0],
                                })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10]" />
                        </div>
                        <button type="submit" className="mt-1 w-full py-2.5 rounded-lg bg-[#3A7D2C] text-white text-sm font-semibold hover:bg-[#2E6622] transition-colors">
                            Add Plant
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}