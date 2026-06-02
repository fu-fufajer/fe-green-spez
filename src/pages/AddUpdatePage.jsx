import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IconArrowLeft } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";

export default function AddUpdatePage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        update: "",
        notes: "",
        photo: null,
    });

    async function sendAddUpdateRequest() {
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();
            formData.append("update", form.update);
            formData.append("notes", form.notes);
            formData.append("plant_id", id);

            if (form.photo) {
                formData.append("photo", form.photo);
            }

            const response = await fetch("http://localhost:3000/plant-updates", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to add update");
            }

            toast.success("Update added!");
            setTimeout(() => {
                navigate(`/plants/${id}`);
            }, 1000);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    async function submitForm(e) {
        e.preventDefault();
        if (!form.update.toString().trim() || !form.notes.trim()) {
            toast.error("Day and notes are required");
            return;
        }

        await sendAddUpdateRequest();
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
                        <h1 className="text-xl font-bold text-[#1E3D10]">
                            Add Update
                        </h1>
                    </div>
                    <form onSubmit={submitForm} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Change
                            </label>
                            <input type="number" placeholder="e.g. 7" value={form.update} onChange={(e) =>
                                setForm({ ...form, update: e.target.value })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Notes
                            </label>
                            <textarea placeholder="How is your plant doing?" value={form.notes} onChange={(e) =>
                                setForm({ ...form, notes: e.target.value })
                            } rows={3} className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors resize-none" />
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
                            Add Update
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}