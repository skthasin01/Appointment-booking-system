import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, NavLink, useNavigate } from 'react-router'

import {
    PiCalendarDotThin,
    PiGridFourThin,
    PiKeyholeThin,
    PiListThin,
    PiMoonThin,
    PiSignOutThin,
    PiSunThin,
    PiUserCircleThin,
    PiUsersThreeThin,
    PiXThin,
} from 'react-icons/pi'
import logoDark from '../../assets/appointease-logo-dark.svg'
import logoLight from '../../assets/appointease-logo.svg'
import useAuth from '../../hooks/useAuth'
import useTheme from '../../hooks/useTheme'
import {
    getChangePasswordPath,
    getProfilePath,
} from '../../utils/profileRoutes'

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Find Doctors', path: '/doctors' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
]

const linkClass = ({ isActive }) =>
    `block whitespace-nowrap rounded-lg px-3 py-2 text-sm transition-colors ${
        isActive ? ' text-primary' : 'text-base-content/70  hover:text-primary'
    }`

const Navbar = () => {
    const { isAuthenticated, role, user, logout } = useAuth()
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)
    const { theme, isDark, toggleTheme } = useTheme()

    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }
        handleScroll() // Check initial scroll position
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const initials =
        user?.name
            ?.split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase() || 'U'

    // Links for signed-in users (desktop dropdown + mobile menu)
    const accountLinks =
        role === 'admin'
            ? [
                  {
                      name: 'Admin Dashboard',
                      path: '/admin',
                      icon: PiGridFourThin,
                  },
                  {
                      name: 'Users',
                      path: '/admin/users',
                      icon: PiUsersThreeThin,
                  },
                  {
                      name: 'Profile',
                      path: getProfilePath(role),
                      icon: PiUserCircleThin,
                  },
                  {
                      name: 'Change Password',
                      path: getChangePasswordPath(role),
                      icon: PiKeyholeThin,
                  },
              ]
            : role === 'doctor'
              ? [
                    {
                        name: 'Doctor Dashboard',
                        path: '/doctor',
                        icon: PiGridFourThin,
                    },
                    {
                        name: 'My Appointments',
                        path: '/my-appointments',
                        icon: PiCalendarDotThin,
                    },
                    {
                        name: 'Profile',
                        path: getProfilePath(role),
                        icon: PiUserCircleThin,
                    },
                    {
                        name: 'Change Password',
                        path: getChangePasswordPath(role),
                        icon: PiKeyholeThin,
                    },
                ]
              : [
                    {
                        name: 'My Appointments',
                        path: '/my-appointments',
                        icon: PiCalendarDotThin,
                    },
                    {
                        name: 'Profile',
                        path: getProfilePath(role),
                        icon: PiUserCircleThin,
                    },
                    {
                        name: 'Change Password',
                        path: getChangePasswordPath(role),
                        icon: PiKeyholeThin,
                    },
                ]

    const handleLogout = () => {
        setIsOpen(false)
        logout()
        toast.success('Signed out')
        navigate('/')
    }

    return (
        <header className='sticky md:fixed top-0 z-50 w-full bg-transparent backdrop-blur-sm py-4'>
            <nav
                className={`navbar mx-auto min-h-0 max-w-7xl flex-nowrap items-center justify-between gap-4 px-4 transition-all duration-300 ease-out md:px-8 ${scrolled ? 'h-10' : 'md:h-24'}`}
            >
                <div className='navbar-start w-auto flex-none'>
                    <Link to='/' className='flex items-center gap-2'>
                        <img
                            src={isDark ? logoDark : logoLight}
                            alt='AppointEase Logo'
                            className={`h-auto max-w-full object-contain transition-all duration-300 ease-in-out ${scrolled ? 'w-32 lg:w-40' : 'w-40 lg:w-48'}`}
                        />
                    </Link>
                </div>

                <div className='hidden items-center lg:flex gap-2'>
                    <div
                        className={`flex items-center gap-1 rounded-xl bg-primary/10 backdrop-blur-lg transition-all duration-300 ease-in-out text-sm font-medium text-primary ${scrolled ? 'p-1' : 'p-1.5'}`}
                    >
                        <ul className='flex flex-nowrap items-center gap-1 font-mulish text-sm font-medium text-base-content/70'>
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <NavLink
                                        to={link.path}
                                        end={link.path === '/'}
                                        className={linkClass}
                                    >
                                        {link.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <span
                            /* Divider */ className='mx-2 h-6 w-px bg-primary/20'
                        />
                        <button
                            type='button'
                            onClick={toggleTheme}
                            className='btn btn-sm btn-ghost btn-square text-base-content/75 hover:bg-base-100/70 hover:text-primary'
                        >
                            {theme === 'dark' ? (
                                <PiSunThin size={20} className='text-warning' />
                            ) : (
                                <PiMoonThin size={20} />
                            )}
                        </button>

                        {isAuthenticated ? (
                            <div className='dropdown dropdown-end font-outfit'>
                                <div
                                    tabIndex={0}
                                    role='button'
                                    className='btn btn-ghost btn-circle'
                                >
                                    <span className='flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary'>
                                        {initials}
                                    </span>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className='menu dropdown-content z-50 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-sm font-outfit'
                                >
                                    <li className='pointer-events-none'>
                                        <div className='flex flex-col items-start gap-0.5 font-outfit'>
                                            <span className='text-sm font-semibold text-base-content'>
                                                {user?.name}
                                            </span>
                                            <span className='text-xs text-base-content/50'>
                                                {user?.email}
                                            </span>
                                        </div>
                                    </li>
                                    {accountLinks.map((link) => (
                                        <li
                                            key={link.path}
                                            className='space-y-1 hover:bg-primary/10 transition-colors duration-200 ease-in-out'
                                        >
                                            <Link to={link.path}>
                                                <link.icon size={20} />
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                    <li>
                                        <button
                                            type='button'
                                            onClick={handleLogout}
                                            className='text-error transition-colors duration-200 ease-in-out hover:bg-error/10'
                                        >
                                            <PiSignOutThin size={20} />
                                            Sign Out
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        ) : (
                            <div className='items-center gap-2 sm:flex ml-1 font-outfit'>
                                <Link
                                    to='/login'
                                    className='btn btn-ghost btn-sm  hover:bg-base-100/70 hover:text-primary'
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to='/register'
                                    className='btn btn-primary btn-sm'
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                <div className='navbar-end w-auto flex-none gap-2 lg:hidden'>
                    <button
                        type='button'
                        onClick={toggleTheme}
                        className='btn btn-sm btn-ghost btn-square text-base-content/75 hover:bg-base-100/70 hover:text-primary ml-4'
                    >
                        {theme === 'dark' ? (
                            <PiSunThin size={24} className='text-warning' />
                        ) : (
                            <PiMoonThin size={24} />
                        )}
                    </button>

                    <button
                        type='button'
                        onClick={() => setIsOpen((value) => !value)}
                        aria-label='Toggle navigation'
                        className='btn btn-ghost btn-square'
                    >
                        {isOpen ? (
                            <PiXThin size={24} />
                        ) : (
                            <PiListThin size={24} />
                        )}
                    </button>
                </div>
            </nav>

            {isOpen && (
                <div className='border-t border-base-300 bg-base-100 shadow-lg lg:hidden'>
                    <ul className='menu font-mulish w-full space-y-1 p-3'>
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <NavLink
                                    to={link.path}
                                    end={link.path === '/'}
                                    onClick={() => setIsOpen(false)}
                                    className={linkClass}
                                >
                                    {link.name}
                                </NavLink>
                            </li>
                        ))}

                        {isAuthenticated && (
                            <>
                                <div className='my-2 border-t border-base-200' />
                                {accountLinks.map((link) => (
                                    <li key={link.path}>
                                        <NavLink
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={linkClass}
                                        >
                                            {link.name}
                                        </NavLink>
                                    </li>
                                ))}
                            </>
                        )}

                        {isAuthenticated ? (
                            <li className='mt-2'>
                                <button
                                    type='button'
                                    onClick={handleLogout}
                                    className='rounded-lg text-error hover:bg-error/10'
                                >
                                    <PiSignOutThin size={20} />
                                    Sign Out
                                </button>
                            </li>
                        ) : (
                            <li className='mt-3 flex-row gap-2 font-outfit'>
                                <Link
                                    to='/login'
                                    onClick={() => setIsOpen(false)}
                                    className='btn btn-ghost btn-sm flex-1 border border-base-300'
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to='/register'
                                    onClick={() => setIsOpen(false)}
                                    className='btn btn-primary btn-sm flex-1'
                                >
                                    Get Started
                                </Link>
                            </li>
                        )}
                    </ul>
                </div>
            )}
        </header>
    )
}

export default Navbar
