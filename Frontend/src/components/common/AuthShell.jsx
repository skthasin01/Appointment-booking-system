import { Link } from 'react-router'

import { PiArrowLeftDuotone, PiMoon, PiSun } from 'react-icons/pi'
import logoDark from '../../assets/appointease-logo-dark.svg'
import logo from '../../assets/appointease-logo.svg'
import doctorWelcomeImage from '../../assets/young-group-hospital-professional.png'
import useTheme from '../../hooks/useTheme'

const AuthShell = ({ title, subtitle, children, footer }) => {
    const { isDark, toggleTheme } = useTheme()

    return (
        <main className='relative flex min-h-screen w-full flex-col overflow-hidden bg-base-100 lg:flex-row'>
            {/* Floating Top Utility Controls (Back Home + Dark Mode) */}
            <div className='fixed top-5 right-5 left-5 z-30 flex items-center justify-between'>
                <Link
                    to='/'
                    className='inline-flex items-center gap-1.5 rounded-lg bg-base-100/80 px-3.5 py-1.5 font-mulish text-xs font-semibold text-base-content/70 shadow-sm backdrop-blur-md transition-colors hover:text-primary'
                >
                    <PiArrowLeftDuotone size={14} />
                    Back to home
                </Link>

                <button
                    type='button'
                    onClick={toggleTheme}
                    aria-label='Toggle dark mode'
                    className='btn btn-ghost btn-rounded btn-sm bg-base-100/80 text-base-content/70 shadow-sm backdrop-blur-md hover:text-primary'
                >
                    {isDark ? (
                        <PiSun size={16} className='text-warning' />
                    ) : (
                        <PiMoon size={16} />
                    )}
                </button>
            </div>

            {/* Mobile Top Arch Illustration (matches phone preview) */}
            <div className='relative flex flex-col items-center justify-end overflow-hidden rounded-b-[50%] bg-primary/15 px-6 pt-16 pb-6 lg:hidden'>
                <img
                    src={doctorWelcomeImage}
                    alt='AppointEase Doctor'
                    className='h-44 w-auto object-contain drop-shadow-md'
                />
            </div>

            {/* Left Column: Centered Minimal Form */}
            <div className='flex flex-1 items-center justify-center px-6 py-10 sm:px-10 lg:py-16'>
                <div className='w-full max-w-md'>
                    <div className='flex flex-col items-center text-center'>
                        <Link to='/'>
                            <img
                                src={isDark ? logoDark : logo}
                                alt='AppointEase Logo'
                                className='h-9 w-auto object-contain'
                            />
                        </Link>

                        <h1 className='mt-6 font-outfit text-3xl font-bold tracking-tight text-base-content sm:text-4xl'>
                            {title}
                        </h1>

                        {subtitle && (
                            <p className='mt-2 font-mulish text-sm text-base-content/60'>
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <div className='mt-8'>{children}</div>

                    {footer && (
                        <div className='mt-6 text-center font-mulish text-sm text-base-content/60'>
                            {footer}
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column: Tall Desktop Arch Panel (matches laptop preview) */}
            <aside className='relative hidden flex-1 items-end justify-center px-10 pt-24 lg:flex'>
                <div className='relative flex h-[86vh] w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-t-4xl bg-primary/15 px-8 pt-14'>
                    <div
                        aria-hidden='true'
                        className='pointer-events-none absolute top-16 h-64 w-64 rounded-full bg-primary/15 blur-3xl'
                    />
                    <img
                        src={doctorWelcomeImage}
                        alt='AppointEase Doctor'
                        className='absolute z-10 w-full object-contain drop-shadow-xl'
                    />
                </div>
            </aside>
        </main>
    )
}

export default AuthShell
