import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const Hero = () => {
    const navigate = useNavigate()
    return (
        <div className="relative flex flex-col justify-center min-h-screen px-4 sm:px-20 xl:px-32 bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white overflow-hidden">

            {/* Background Pattern Overlay */}
            <svg
                className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                viewBox="0 0 800 600"
            >
                <defs>
                    <pattern
                        id="pattern-circles"
                        x="0"
                        y="0"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                    >
                        <circle cx="10" cy="10" r="2" fill="white" />
                    </pattern>
                </defs>
                <rect width="800" height="600" fill="url(#pattern-circles)" />
            </svg>

            <div className="relative max-w-4xl py-24">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6 drop-shadow-lg">
                    Create Amazing Content with <span className="text-indigo-400">AI Tools</span>
                </h1>
                <p className="text-xl sm:text-2xl max-w-xl leading-relaxed text-indigo-200 drop-shadow-md">
                    Transform your content creations with our suite of premium AI tools.
                    Write articles, generate images, and enhance your workflow effortlessly.
                </p>
                <div className="mt-12">
                    <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-lg text-xl font-semibold shadow-lg transition duration-300 cursor-pointer"
                        onClick={() => navigate('/ai')}
                    >
                        Get Started
                    </button>
                </div>
                <div className="mt-8 flex items-center space-x-3 text-indigo-300 text-sm font-medium select-none">
                    <img src={assets.user_group} alt="User Group Icon" className="h-6 w-auto" />
                    <span>Trusted by 1K People</span>
                </div>

            </div>
        </div>
    );
};

export default Hero;
