import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IconLeaf } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";

export default function RegisterPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });

    async function sendRegisterRequest() {
        try {
            const response = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Register failed");
            }

            toast.success("Register successful!");
            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    async function submitForm(e) {
        e.preventDefault();
        if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
            toast.error("Make sure to fill in all fields");
            setForm({
                username: "",
                email: "",
                password: "",
            });
            return;
        }
        await sendRegisterRequest();
    }

    return (
        <>
            <Toaster position="top-right" />
            <div className="min-h-screen bg-[#F6F8F2] flex items-center justify-center">
                <div className="bg-white rounded-2xl shadow-sm border border-[#E2EDD6] p-10 w-full max-w-sm flex flex-col gap-6">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="w-12 h-12 rounded-full bg-[#E4EED8] flex items-center justify-center">
                            <IconLeaf size={24} stroke={1.5} color="#4A7C35" />
                        </div>
                        <h1 className="text-xl font-bold text-[#1E3D10]">
                            Create an account
                        </h1>
                        <p className="text-sm text-[#7A9E62]">
                            Start tracking your plants today
                        </p>
                    </div>
                    <form onSubmit={submitForm} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Username
                            </label>
                            <input type="text" placeholder="Your username" value={form.username} onChange={(e) =>
                                setForm({
                                    ...form,
                                    username: e.target.value,
                                })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Email
                            </label>
                            <input type="email" placeholder="you@email.com" value={form.email} onChange={(e) =>
                                setForm({
                                    ...form,
                                    email: e.target.value,
                                })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Password
                            </label>
                            <input type="password" placeholder="Min. 8 characters" value={form.password} onChange={(e) =>
                                setForm({
                                    ...form,
                                    password: e.target.value,
                                })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <button type="submit" className="mt-1 w-full py-2.5 rounded-lg bg-[#3A7D2C] text-white text-sm font-semibold hover:bg-[#2E6622] transition-colors">
                            Register
                        </button>
                    </form>
                    <p className="text-center text-xs text-[#A0B890]">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/login")} className="text-[#3A7D2C] font-semibold cursor-pointer hover:underline">
                            Sign in
                        </span>
                    </p>
                </div>
            </div>
        </>
    );
}