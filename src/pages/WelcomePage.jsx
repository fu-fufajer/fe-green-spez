import { Link, useNavigate } from "react-router-dom";
import { IconLeaf } from "@tabler/icons-react";

const WelcomePage = () => {
    return (
        <div className="min-h-screen bg-[#F6F8F2] flex items-center justify-center">
            <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-20 h-20 rounded-full bg-[#E4EED8] flex items-center justify-center">
                    <IconLeaf size={36} stroke={1.5} color="#4A7C35" />
                </div>
                <div className="flex flex-col gap-2">
                    <h1 className="text-5xl font-bold text-[#1E3D10] tracking-tight">Green Spez</h1>
                    <p className="text-base text-[#7A9E62]">Track your plants and never miss a care routine.</p>
                </div>
                <div className="flex gap-3 mt-2">
                    <Link to="/register">
                        <button className="px-8 py-2.5 rounded-lg bg-[#3A7D2C] text-white text-sm font-semibold hover:bg-[#2E6622] transition-colors">
                            Get Started
                        </button>
                    </Link>
                    <Link to="/login">
                        <button className="px-8 py-2.5 rounded-lg border border-[#C2D9A8] text-[#2E5A1E] text-sm font-semibold hover:bg-[#EDF3E6] transition-colors">
                            Sign In
                        </button>
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default WelcomePage;