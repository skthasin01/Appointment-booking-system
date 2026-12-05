import toast from 'react-hot-toast'
import { Link, NavLink, useNavigate } from 'react-router'

import {
    PiCalendarCheckDuotone,
    PiCalendarDotsDuotone,
    PiFirstAidKitDuotone,
    PiGlobeDuotone,
    PiHouseLineDuotone,
    PiSignOut,
    PiStarDuotone,
    PiStethoscopeDuotone,
    PiUserDuotone,
    PiUsersThreeDuotone,
} from 'react-icons/pi'
import logoDark from '../../assets/appointease-logo-dark.svg'
import logo from '../../assets/appointease-logo.svg'
import useAuth from '../../hooks/useAuth'
import useTheme from '../../hooks/useTheme'

const doctorMenu = [
    { name: 'Dashboard', icon: PiHouseLineDuotone, path: '/doctor', end: true },
    {
        name: 'Appointments',
        icon: PiCalendarCheckDuotone,
        path: '/doctor/appointments',
    },
    {
        name: 'My Schedule',
        icon: PiCalendarDotsDuotone,
        path: '/doctor/schedule',
    },
    {
        name: 'My Services',
        icon: PiFirstAidKitDuotone,
        path: '/doctor/services',
    },
    { name: 'My Profile', icon: PiUserDuotone, path: '/doctor/profile' },
]

const adminMenu = [
    { name: 'Dashboard', icon: PiHouseLineDuotone, path: '/admin', end: true },
    {
        name: 'Appointments',
        icon: PiCalendarCheckDuotone,
        path: '/admin/appointments',
    },
    { name: 'Doctors', icon: PiStethoscopeDuotone, path: '/admin/doctors' },
    { name: 'Users', icon: PiUsersThreeDuotone, path: '/admin/users' },
    { name: 'Reviews', icon: PiStarDuotone, path: '/admin/reviews' },
    { name: 'My Profile', icon: PiUserDuotone, path: '/admin/profile' },
]

const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-3 font-mulish text-sm font-medium transition-all duration-200 ${
        isActive
            ? 'bg-primary text-primary-content shadow-sm shadow-primary/25'
            : 'text-base-content/70 hover:bg-primary/10 hover:text-primary'
    }`

export default function Sidebar({ onNavigate }) {
    const { isAdmin, logout } = useAuth()
    const { isDark } = useTheme()
    const navigate = useNavigate()
    const menuItems = isAdmin ? adminMenu : doctorMenu

    const handleLogout = () => {
        onNavigate?.()
        logout()
        toast.success('Signed out')
        navigate('/')
    }

    return (
        <aside className='flex h-full w-full flex-col overflow-hidden bg-base-100'>
            {/* Brand Header */}
            <div className='border-b border-base-300/70 px-6 py-5'>
                <Link
                    to='/'
                    onClick={onNavigate}
                    className='inline-flex items-center'
                >
                    <img
                        src={isDark ? logoDark : logo}
                        alt='AppointEase Logo'
                        className='h-8 w-auto object-contain'
                    />
                </Link>
                <div className='mt-2.5'>
                    <span className='badge badge-soft badge-primary rounded-full px-3 py-2 font-mulish text-[11px] font-semibold'>
                        {isAdmin ? 'Admin Dashboard' : 'Doctor Dashboard'}
                    </span>
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className='min-h-0 flex-1 space-y-1.5 overflow-y-auto p-4'>
                <p className='mb-3 px-3 font-mulish text-[11px] font-semibold uppercase tracking-wider text-base-content/45'>
                    Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon

                    return (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.end}
                            onClick={onNavigate}
                            className={linkClass}
                        >
                            <Icon size={18} className='text-base opacity-85' />
                            <span>{item.name}</span>
                        </NavLink>
                    )
                })}
            </nav>

            {/* Footer Actions */}
            <div className='flex-none space-y-1.5 border-t border-base-300/70 p-4 font-mulish text-sm font-medium'>
                <Link
                    to='/'
                    onClick={onNavigate}
                    className='flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-base-content/70 transition-colors hover:bg-base-200 hover:text-primary'
                >
                    <PiGlobeDuotone size={16} className='text-base' />
                    Back to website
                </Link>

                <button
                    type='button'
                    onClick={handleLogout}
                    className='flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-error transition-colors hover:bg-error/10'
                >
                    <PiSignOut size={16} className='text-base' />
                    Logout
                </button>
            </div>
        </aside>
    )
}
