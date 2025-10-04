import { Protect, useClerk } from '@clerk/clerk-react'
import { Eraser, FileText, Hash, House, Image, LogOut, Scissors, SquarePen, User } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

// Navigation items
const navItems = [
    { to: '/ai', label: 'Dashboard', Icon: House },
    { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
    { to: '/ai/generate-images', label: 'Generate Image', Icon: Image },
    { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    { to: '/ai/remove-object', label: 'Remove Objects', Icon: Scissors },
    { to: '/ai/resume-review', label: 'Review Resume', Icon: FileText },
    { to: '/ai/community', label: 'Community', Icon: User }
]

const Sidebar = ({ sidebar, setSidebar }) => {
    const clerk = useClerk()
    const user = clerk.user
    const { signOut, openUserProfile } = clerk

    return (
        <div
            className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center
            max-sm:fixed max-sm:top-14 max-sm:left-0 max-sm:h-full z-50 transition-transform duration-300 ease-in-out
            ${sidebar ? 'max-sm:translate-x-0' : 'max-sm:-translate-x-full'}`}
        >
            {/* User Avatar & Name */}
            <div className='my-7 w-full flex flex-col items-center'>
                <img
                    src={user?.imageUrl}
                    alt='User avatar'
                    className='w-16 h-16 rounded-full object-cover mx-auto border-2 border-[#3C81F6] shadow'
                />
                <h1 className='mt-2 text-lg font-semibold text-gray-800 text-center'>
                    {user?.fullName}
                </h1>
            </div>

            {/* Navigation Links */}
            <nav className='flex flex-col gap-2 w-full px-2 mb-6'>
                {navItems.map(({ to, label, Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/ai'}
                        onClick={() => setSidebar(false)}
                        className={({ isActive }) =>
                            `px-4 py-2 flex items-center gap-3 rounded-lg font-medium transition-all
                            ${isActive
                                ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white shadow-lg'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-[#3C81F6]'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-[#3C81F6]'}`} />
                                <span>{label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className='w-full border-t border-gray-200 p-4 px-7 flex items-center justify-between'>
                <div className='flex gap-2 items-center cursor-pointer ' onClick={openUserProfile}>
                    <img src={user.imageUrl} className='w-8 rounded-full' alt='user avatar ' />
                    <div>
                        <h1 className='text-sm font-medium'>{user.fullName}</h1>
                        <p className='text-xs text-gray-500'>
                            <Protect plan='premium_plan' fallback="Free ">
                                Premium
                            </Protect>

                            Plan

                        </p>
                    </div>
                </div>

                <LogOut onClick={signOut} className='w-4.5 text-gray-400 hover:text-gray-700 transition cursor-pointer' />

            </div>
        </div>
    )
}

export default Sidebar
