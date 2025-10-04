import React from 'react';
import { AiToolsData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';

const Tools = () => {
    const navigate = useNavigate();
    const { user } = useUser();

    // Animation variants
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.15,
                duration: 0.5,
                ease: 'easeOut',
            },
        }),
    };

    return (
        <div className="bg-gradient-to-br from-blue-950 via-indigo-800 to-purple-900 py-20 px-4 sm:px-20 xl:px-32 text-white">
            {/* Heading */}
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h2 className="text-4xl font-extrabold text-white mb-4">
                    Powerful AI Tools
                </h2>
                <p className="text-lg text-indigo-200">
                    Everything you need to create, enhance and optimize your content with cutting-edge AI Technology
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {AiToolsData.map((tool, index) => (
                    <motion.div
                        key={index}
                        custom={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={cardVariants}
                        onClick={() => user && navigate(tool.path)}
                        className="group relative backdrop-blur-lg bg-white/10 dark:bg-white/5 border border-white/10 rounded-xl shadow-lg p-6 cursor-pointer transform hover:scale-[1.02] hover:shadow-2xl transition duration-300"
                    >
                        {/* Optional Badge */}
                        <span className="absolute top-4 right-4 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full font-medium shadow-md">
                            Popular
                        </span>

                        {/* Icon */}
                        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-200 text-indigo-800 text-3xl mx-auto mb-4">
                            <tool.Icon />
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-semibold text-indigo-100 text-center mb-2">
                            {tool.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-indigo-200 text-center leading-relaxed">
                            Unlock smarter workflows, boost creativity, and save hours with intelligent tools built for speed and precision.
                        </p>

                        {/* Arrow (on hover) */}
                        <div className="flex justify-center mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-indigo-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </motion.div>


                ))}
            </div>
        </div>

    );
};

export default Tools;
