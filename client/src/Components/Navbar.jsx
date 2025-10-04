import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'


const Navbar = () => {
    const navigate = useNavigate()
    const { user } = useUser()
    const { openSignIn } = useClerk()

    return (
        <div className='fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32'>
            <img src={assets.logo} alt="logo" className='w-32 sm:w-44 cursor-pointer' onClick={() => navigate('/')} />

            {
                user ? <UserButton /> : (
                    <button
                        className='group flex items-center gap-2 rounded-full text-sm cursor-pointer bg-blue-600 hover:bg-primary transition-all duration-300 text-white px-10 py-2.5'
                        onClick={openSignIn}
                        aria-label="Sign in to your account"
                    >
                        Get Started
                        <ArrowRight className='w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300' />
                    </button>

                )
            }

        </div>
    )
}

export default Navbar
