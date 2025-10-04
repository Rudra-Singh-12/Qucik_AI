import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import Sidebar from '../Components/Sidebar'
import { SignIn, useUser } from '@clerk/clerk-react'

const Layout = () => {
    const [sidebar, setSidebar] = useState(false)
    const navigate = useNavigate()
    const { user } = useUser()
    return user ? (
        <div className='flex flex-col items-start justify-start h-screen'>

            <nav className="w-full top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-14 px-4 flex items-center justify-between">
                {/* Logo */}
                <img
                    src={assets.logo}
                    alt="Logo"
                    className="h-8 cursor-pointer"
                    onClick={() => navigate('/')}
                />

                {/* Toggle button for sidebar (mobile only) */}
                <div className="sm:hidden">
                    {sidebar ? (
                        <X
                            onClick={() => setSidebar(false)}
                            className="w-6 h-6 text-gray-600 cursor-pointer"
                        />
                    ) : (
                        <Menu
                            onClick={() => setSidebar(true)}
                            className="w-6 h-6 text-gray-600 cursor-pointer"
                        />
                    )}
                </div>
            </nav>

            <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
                <Sidebar sidebar={sidebar} setSidebar={Sidebar} />
                <div className='flex-1 bg-[#F$F&FB]'>
                    <Outlet />
                </div>
            </div>


        </div>
    ) : (
        <div className='flex items-center justify-center h-screen'>
            <SignIn />
        </div>
    )
}

export default Layout
