import { useState } from "react";
import { IconLeaf } from "@tabler/icons-react";
import toast, { Toaster } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate();
    const { login } = useAuth();

    async function sendLoginRequest() {
        try {
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message || "Login failed");
            }

            login(result.data.token);
            toast.success("Login successful!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        }
    }

    async function submitForm(e) {
        e.preventDefault();
        if (!form.email.trim() || !form.password.trim()) {
            toast.error("Make sure to fill in all fields");
            return;
        }

        await sendLoginRequest();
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
                            Welcome back
                        </h1>
                        <p className="text-sm text-[#7A9E62]">
                            Sign in to your Green Spez account
                        </p>
                    </div>
                    <form onSubmit={submitForm} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Email
                            </label>
                            <input type="email" id="email" placeholder="Your Email" value={form.email} onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-medium text-[#4A6A35]">
                                Password
                            </label>
                            <input type="password" id="password" placeholder="Your password" value={form.password} onChange={(e) =>
                                setForm({ ...form, password: e.target.value })
                            } className="px-3 py-2.5 rounded-lg border border-[#D4E4BC] bg-[#F9FBF6] text-sm text-[#1E3D10] outline-none focus:border-[#4A7C35] transition-colors" />
                        </div>
                        <button type="submit" className="mt-1 w-full py-2.5 rounded-lg bg-[#3A7D2C] text-white text-sm font-semibold hover:bg-[#2E6622] transition-colors">
                            Sign In
                        </button>
                    </form>
                    <p className="text-center text-xs text-[#A0B890]">
                        Don't have an account?{" "}
                        <Link to="/register">
                            <span className="text-[#3A7D2C] font-semibold cursor-pointer hover:underline">
                                Register
                            </span>
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}