import { PricingTable } from '@clerk/clerk-react';
import React from 'react';

const Plan = () => {
    return (
        <div className="bg-gradient-to-b from-gray-100 to-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                    Choose the Right Plan for You
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                    Whether you're just getting started or scaling your business, our flexible pricing plans are designed to grow with you. Pick the one that suits your needs best and upgrade anytime.
                </p>
            </div>

            {/* Pricing Table Container */}
            <div className="flex justify-center">
                <div className="w-full max-w-6xl bg-white shadow-lg rounded-xl p-8">
                    <PricingTable />
                </div>
            </div>
        </div>
    );
};

export default Plan;
