// src/pages/SignInPage.jsx (or .tsx if using TypeScript)

import React from 'react'
import { SignIn } from '@clerk/clerk-react'

const SignInPage = () => {
    return (
        <div className="flex justify-center items-center min-h-screen bg-[#0F172A]">
            <SignIn
                routing="path"
                path="/sign-in"
                appearance={{
                    variables: {
                        colorPrimary: "#1E3A8A",
                        colorBackground: "#0F172A",
                        colorText: "#F8FAFC",
                        fontFamily: "Outfit, sans-serif",
                    },
                    elements: {
                        card: "bg-[#0F172A] text-[#F8FAFC] border border-gray-700 shadow-xl",
                        headerTitle: "text-white text-xl font-semibold",
                        headerSubtitle: "text-gray-400",
                        socialButtonsBlockButton: "bg-gray-800 text-white hover:bg-gray-700",
                        formFieldInput: "bg-gray-900 text-white placeholder:text-gray-400",
                        formFieldLabel: "text-gray-300",
                        formButtonPrimary: "bg-primary text-white hover:bg-primary-light transition-all",
                        footerActionText: "text-gray-400",
                        footerActionLink: "text-primary hover:underline",
                    }
                }}
            />
        </div>
    )
}

export default SignInPage
