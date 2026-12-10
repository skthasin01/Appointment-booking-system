import {
    PiArrowRightDuotone,
    PiEnvelopeThin,
    PiFacebookLogoThin,
    PiInstagramLogoThin,
    PiLinkedinLogoThin,
    PiMapPinThin,
    PiPhoneThin,
    PiXLogoThin,
} from 'react-icons/pi'
import { Link } from 'react-router'
import logoDark from '../../assets/appointease-logo-dark.svg'
import logoLight from '../../assets/appointease-logo.svg'
import useAuth from '../../hooks/useAuth'
import useTheme from '../../hooks/useTheme'

const Footer = () => {
    const { isDark } = useTheme()
    const { isAuthenticated } = useAuth()
    return (
        <footer className='border-t border-base-300 bg-base-200 text-slate-600'>
            {/* Main Footer */}
            <div className='mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8'>
                {/* Brand Section */}
                <div>
                    <Link to='/'>
                        <img
                            src={isDark ? logoDark : logoLight}
                            alt='AppointEase Logo'
                            className='h-auto w-40 lg:w-60 max-w-full object-contain'
                        />
                    </Link>

                    <p className='max-w-xs font-mulish text-sm mt-5 leading-6'>
                        Making appointment booking simple, convenient and
                        stress-free. Connect with trusted doctors and book your
                        appointments with ease.
                    </p>

                    {/* Social Links */}
                    <div className='mt-6 flex items-center gap-3'>
                        {[
                            {
                                icon: <PiFacebookLogoThin size={18} />,
                                url: '#',
                                label: 'Facebook',
                            },
                            {
                                icon: <PiInstagramLogoThin size={18} />,
                                url: '#',
                                label: 'Instagram',
                            },
                            {
                                icon: <PiXLogoThin size={18} />,
                                url: '#',
                                label: 'Twitter',
                            },
                            {
                                icon: <PiLinkedinLogoThin size={18} />,
                                url: '#',
                                label: 'LinkedIn',
                            },
                        ].map((social) => (
                            <a
                                key={social.label}
                                href={social.url}
                                aria-label={social.label}
                                className='flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 text-primary transition hover:border-primary hover:bg-primary hover:text-white'
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className='mb-5 font-outfit text-lg font-bold'>
                        Quick Links
                    </h3>

                    <ul className='space-y-3 font-mulish text-sm'>
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'Find Doctors', path: '/doctors' },
                            { name: 'About Us', path: '/about' },
                            { name: 'Contact Us', path: '/contact' },
                        ].map((link) => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className='transition hover:pl-1 hover:text-primary'
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Account */}
                <div>
                    <h3 className='mb-5 font-outfit text-lg font-bold'>
                        Account
                    </h3>

                    <ul className='space-y-3 font-mulish text-sm'>
                        {isAuthenticated ? (
                            <li>
                                <Link
                                    to='/my-appointments'
                                    className='transition hover:text-primary'
                                >
                                    My Appointments
                                </Link>
                            </li>
                        ) : (
                            <>
                                <li>
                                    <Link
                                        to='/login'
                                        className='transition hover:text-primary'
                                    >
                                        Sign In
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to='/register'
                                        className='transition hover:text-primary'
                                    >
                                        Create Account
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className='mb-5 font-outfit text-lg font-bold'>
                        Get In Touch
                    </h3>

                    <ul className='space-y-4 text-sm'>
                        <li className='flex items-center gap-3'>
                            <PiEnvelopeThin
                                size={24}
                                className='mt-1 text-primary'
                            />
                            <span>support@appointease.com</span>
                        </li>

                        <li className='flex items-center gap-3'>
                            <PiPhoneThin
                                size={24}
                                className='mt-1 text-primary'
                            />
                            <span>+880 1XXXXXXXXX</span>
                        </li>

                        <li className='flex items-center gap-3'>
                            <PiMapPinThin
                                size={24}
                                className='mt-1 text-primary'
                            />
                            <span>Khulna, Bangladesh</span>
                        </li>
                    </ul>

                    <Link
                        to='/contact'
                        className='mt-5 inline-flex items-center gap-2 text-base font-outfit font-semibold text-primary hover:gap-3'
                    >
                        Contact Us{' '}
                        <PiArrowRightDuotone size={22} className='text-xs' />
                    </Link>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className='border-t border-base-300'>
                <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center font-mulish text-xs text-slate-500 sm:flex-row lg:px-8'>
                    <p>
                        &copy; {new Date().getFullYear()} AppointEase. All
                        rights reserved.
                    </p>

                    <p>Designed with care for a better booking experience.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
