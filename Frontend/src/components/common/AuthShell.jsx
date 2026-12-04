// import { FaCalendarCheck, FaShieldAlt, FaStar, FaUserCheck } from 'react-icons/fa';

// const benefits = [
//   {
//     icon: FaUserCheck,
//     title: 'Verified doctors',
//     text: 'Every profile is reviewed before it goes live.',
//   },
//   {
//     icon: FaCalendarCheck,
//     title: 'Live availability',
//     text: 'Only real, open time slots are shown.',
//   },
//   {
//     icon: FaShieldAlt,
//     title: 'Free cancellation',
//     text: 'Change your plans without the hassle.',
//   },
// ];

// const AuthShell = ({ title, subtitle, children, footer }) => (
//   <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
//     <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
//       <div className="flex items-center">
//         <div className="mx-auto w-full max-w-md lg:mx-0">
//           <h1 className="text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
//             {title}
//           </h1>
//           <p className="mt-2 text-sm leading-6 text-base-content/60">
//             {subtitle}
//           </p>

//           <div className="mt-8">{children}</div>

//           {footer && (
//             <div className="mt-6 text-center text-sm text-base-content/60">
//               {footer}
//             </div>
//           )}
//         </div>
//       </div>

//       <aside className="hidden lg:block">
//         <div className="card h-full border border-base-300 bg-base-200 shadow-sm">
//           <div className="card-body justify-center gap-8 p-10">
//             <div>
//               <h2 className="text-3xl font-bold tracking-tight text-base-content">
//                 Care that fits your schedule
//               </h2>
//               <p className="mt-3 text-sm leading-6 text-base-content/60">
//                 Book trusted doctors, choose a time that works for you, and keep
//                 every appointment in one place.
//               </p>
//             </div>

//             <ul className="space-y-5">
//               {benefits.map((benefit) => (
//                 <li key={benefit.title} className="flex items-start gap-3">
//                   <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary">
//                     <benefit.icon />
//                   </span>
//                   <div>
//                     <p className="text-sm font-semibold text-base-content">
//                       {benefit.title}
//                     </p>
//                     <p className="text-sm text-base-content/60">
//                       {benefit.text}
//                     </p>
//                   </div>
//                 </li>
//               ))}
//             </ul>

//             <div className="card border border-base-300 bg-base-100 shadow-sm">
//               <div className="card-body gap-4 p-5">
//                 <div className="flex items-center gap-3">
//                   <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
//                     AR
//                   </span>
//                   <div className="flex-1">
//                     <p className="text-sm font-semibold text-base-content">
//                       Dr. Ayesha Rahman
//                     </p>
//                     <p className="text-xs text-base-content/60">
//                       Cardiologist · Dhaka
//                     </p>
//                   </div>
//                   <span className="badge badge-soft badge-success rounded-full">
//                     Confirmed
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between rounded-xl bg-base-200 px-4 py-3 text-sm">
//                   <span className="inline-flex items-center gap-2 text-base-content/70">
//                     <FaCalendarCheck className="text-primary" />
//                     Nov 18, 2026
//                   </span>
//                   <span className="font-semibold text-base-content">
//                     10:30 AM
//                   </span>
//                 </div>

//                 <div className="inline-flex items-center gap-1.5 text-sm text-base-content/60">
//                   <FaStar className="text-warning" />
//                   4.9 · 128 reviews
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </aside>
//     </div>
//   </section>
// );

// export default AuthShell;

// import {
//     FaArrowLeft,
//     FaCalendarCheck,
//     FaMoon,
//     FaShieldAlt,
//     FaStar,
//     FaSun,
//     FaUserCheck,
// } from 'react-icons/fa'
// import { Link } from 'react-router'

// import logo from '../../assets/appointease-logo.svg'
// import heroImage from '../../assets/hero-img.png'
// import useTheme from '../../hooks/useTheme'

// const AuthShell = ({ title, subtitle, children, footer }) => {
//     const { isDark, toggleTheme } = useTheme()

//     return (
//         <main className='relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-base-200 p-4 sm:p-6 lg:p-10'>
//             {/* Soft Ambient Clinical Glows */}
//             <div
//                 aria-hidden='true'
//                 className='pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl'
//             />
//             <div
//                 aria-hidden='true'
//                 className='pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl'
//             />

//             {/* Main Centered Split Card */}
//             <div className='relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-base-300/70 bg-base-100 p-3 shadow-[0_20px_70px_0_rgba(32,168,111,0.12)] lg:min-h-[640px] lg:grid-cols-2 lg:p-4'>
//                 {/* Left Column: Vibrant Clinical Showcase Panel */}
//                 <aside className='relative hidden flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 p-8 text-primary-content lg:flex xl:p-10'>
//                     {/* Decorative Soft Circles */}
//                     <div
//                         aria-hidden='true'
//                         className='pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl'
//                     />
//                     <div
//                         aria-hidden='true'
//                         className='pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-black/10 blur-2xl'
//                     />

//                     {/* Top Tag */}
//                     <div className='relative z-10 flex items-center justify-between'>
//                         <span className='inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-mulish text-xs font-semibold backdrop-blur-sm'>
//                             <FaShieldAlt className='text-[11px]' />
//                             Trusted by 12,000+ patients
//                         </span>
//                     </div>

//                     {/* Headline with Curved Underline Accent */}
//                     <div className='relative z-10 mt-6'>
//                         <h2 className='font-outfit text-4xl font-bold leading-tight tracking-tight'>
//                             Simplify healthcare with{' '}
//                             <span className='relative inline-block'>
//                                 AppointEase.
//                                 <svg
//                                     viewBox='0 0 220 12'
//                                     fill='none'
//                                     className='absolute -bottom-2 left-0 w-full text-warning'
//                                 >
//                                     <path
//                                         d='M3 9C55 2.5 160 2 217 8.5'
//                                         stroke='currentColor'
//                                         strokeWidth='3.5'
//                                         strokeLinecap='round'
//                                     />
//                                 </svg>
//                             </span>
//                         </h2>
//                         <p className='mt-5 max-w-sm font-mulish text-sm leading-6 text-primary-content/85'>
//                             Find verified specialists, view real-time weekly
//                             schedules, and book your visit in under a minute.
//                         </p>

//                         {/* Quick Trust Highlights */}
//                         <div className='mt-5 flex flex-wrap gap-2 font-mulish text-xs'>
//                             <span className='inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1'>
//                                 <FaUserCheck /> Verified Doctors
//                             </span>
//                             <span className='inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1'>
//                                 <FaCalendarCheck /> Live Slots
//                             </span>
//                         </div>
//                     </div>

//                     {/* Bottom Illustration + Floating Confirmed Visit Card */}
//                     <div className='relative z-10 mt-6 flex items-end justify-between gap-4'>
//                         <div className='w-full max-w-[235px] rounded-2xl border border-white/20 bg-white/15 p-3.5 backdrop-blur-md'>
//                             <div className='flex items-center justify-between gap-2'>
//                                 <div className='min-w-0'>
//                                     <p className='truncate font-outfit text-sm font-bold'>
//                                         Dr. Sajid Mahmud
//                                     </p>
//                                     <p className='font-mulish text-[11px] text-primary-content/80'>
//                                         Neurology · 10:30 AM
//                                     </p>
//                                 </div>
//                                 <span className='rounded-full bg-success px-2 py-0.5 font-mulish text-[10px] font-bold text-success-content'>
//                                     Confirmed
//                                 </span>
//                             </div>
//                             <div className='mt-2.5 flex items-center gap-1.5 font-mulish text-xs text-primary-content/90'>
//                                 <FaStar className='text-warning' />
//                                 <span className='font-semibold'>5.0</span>
//                                 <span className='opacity-75'>
//                                     (243 reviews)
//                                 </span>
//                             </div>
//                         </div>

//                         <img
//                             src={heroImage}
//                             alt='AppointEase Doctor'
//                             className='h-40 w-auto flex-none object-contain drop-shadow-xl'
//                         />
//                     </div>
//                 </aside>

//                 {/* Right Column: Clean Minimal Form Panel */}
//                 <div className='relative flex flex-col justify-between px-5 py-8 sm:px-10 sm:py-10'>
//                     {/* Top Micro Utility Row (Back Home + Dark Mode Toggle) */}
//                     <div className='flex items-center justify-between'>
//                         <Link
//                             to='/'
//                             className='inline-flex items-center gap-1.5 font-mulish text-xs font-semibold text-base-content/60 transition-colors hover:text-primary'
//                         >
//                             <FaArrowLeft className='text-[10px]' />
//                             Back to home
//                         </Link>

//                         <button
//                             type='button'
//                             onClick={toggleTheme}
//                             aria-label='Toggle dark mode'
//                             className='btn btn-ghost btn-circle btn-sm text-base-content/70 hover:text-primary'
//                         >
//                             {isDark ? (
//                                 <FaSun className='text-sm text-warning' />
//                             ) : (
//                                 <FaMoon className='text-sm' />
//                             )}
//                         </button>
//                     </div>

//                     {/* Center Brand + Heading + Form */}
//                     <div className='mx-auto my-auto w-full max-w-sm py-8'>
//                         <div className='flex flex-col items-center text-center'>
//                             <Link to='/'>
//                                 <img
//                                     src={logo}
//                                     alt='AppointEase Logo'
//                                     className='h-9 w-auto object-contain'
//                                 />
//                             </Link>

//                             <h1 className='mt-6 font-outfit text-3xl font-bold tracking-tight text-base-content'>
//                                 {title}
//                             </h1>
//                             <p className='mt-2 font-mulish text-sm text-base-content/60'>
//                                 {subtitle}
//                             </p>
//                         </div>

//                         <div className='mt-8'>{children}</div>
//                     </div>

//                     {/* Bottom Footer Link */}
//                     {footer ? (
//                         <div className='text-center font-mulish text-sm text-base-content/60'>
//                             {footer}
//                         </div>
//                     ) : (
//                         <div />
//                     )}
//                 </div>
//             </div>
//         </main>
//     )
// }

// export default AuthShell

import { Link } from 'react-router'

import { PiArrowLeftThin, PiMoonThin, PiSunThin } from 'react-icons/pi'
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
                    <PiArrowLeftThin size={14} />
                    Back to home
                </Link>

                <button
                    type='button'
                    onClick={toggleTheme}
                    aria-label='Toggle dark mode'
                    className='btn btn-ghost btn-rounded btn-sm bg-base-100/80 text-base-content/70 shadow-sm backdrop-blur-md hover:text-primary'
                >
                    {isDark ? (
                        <PiSunThin size={16} className='text-warning' />
                    ) : (
                        <PiMoonThin size={16} />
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
