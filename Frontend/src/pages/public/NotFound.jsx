import {
    PiArrowRightDuotone,
    PiEnvelopeDuotone,
    PiExclamationMarkBold,
    PiHouseDuotone,
    PiMagnifyingGlassDuotone,
    PiStethoscopeDuotone,
} from 'react-icons/pi'
import { Link } from 'react-router'

const destinations = [
    {
        title: 'Find doctors',
        text: 'Browse verified specialists and their open slots.',
        path: '/doctors',
        icon: PiStethoscopeDuotone,
    },
    {
        title: 'About us',
        text: 'Learn how AppointEase keeps booking simple.',
        path: '/about',
        icon: PiExclamationMarkBold,
    },
    {
        title: 'Contact us',
        text: 'Questions? Send our team a message.',
        path: '/contact',
        icon: PiEnvelopeDuotone,
    },
]

const NotFound = () => (
    <div className='relative isolate flex min-h-screen items-center overflow-hidden bg-base-200 pt-32 pb-24 sm:pt-36 lg:pt-40'>
        {/* Ambient Clinical Glows */}
        <div
            aria-hidden='true'
            className='pointer-events-none absolute -top-20 right-10 -z-10 h-80 w-80 rounded-full bg-primary/20 blur-3xl'
        />
        <div
            aria-hidden='true'
            className='pointer-events-none absolute -bottom-24 left-10 -z-10 h-80 w-80 rounded-full bg-secondary/15 blur-3xl'
        />

        <section className='mx-auto w-full max-w-5xl px-6 lg:px-8'>
            {/* Main 404 Card */}
            <div className='mx-auto max-w-2xl rounded-2xl border border-base-300/80 bg-base-100 p-8 text-center shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.08)] sm:p-12'>
                <span className='badge badge-outline badge-primary bg-primary/5 px-3.5 py-3 font-mulish text-xs font-semibold uppercase tracking-wider'>
                    Error 404
                </span>

                <p className='mt-4 font-outfit text-7xl font-extrabold tracking-tight text-primary sm:text-8xl'>
                    404
                </p>

                <h1 className='mt-3 font-outfit text-3xl font-bold tracking-tight text-base-content sm:text-4xl'>
                    We couldn&apos;t find that page
                </h1>

                <p className='mx-auto mt-4 max-w-lg font-mulish text-base leading-7 text-base-content/65'>
                    The page you are looking for may have moved, or the link may
                    be out of date. Let&apos;s get you back on track.
                </p>

                <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
                    <Link
                        to='/'
                        className='btn btn-primary h-12 rounded-xl px-6 font-outfit text-sm font-semibold shadow-md shadow-primary/20'
                    >
                        <PiHouseDuotone size={16} />
                        Back to home
                    </Link>
                    <Link
                        to='/doctors'
                        className='btn btn-ghost h-12 rounded-xl border border-base-300 bg-base-200/50 px-6 font-outfit text-sm font-semibold text-base-content/80 hover:border-primary/40 hover:bg-base-200 hover:text-primary'
                    >
                        <PiMagnifyingGlassDuotone size={16} />
                        Find doctors
                    </Link>
                </div>
            </div>

            {/* Quick Destination Cards */}
            <div className='mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3'>
                {destinations.map((item) => {
                    const Icon = item.icon
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className='group card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_40px_0_rgba(32,168,111,0.12)]'
                        >
                            <div className='card-body gap-3 p-6'>
                                <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content'>
                                    <Icon className='text-base' />
                                </span>
                                <div>
                                    <h2 className='flex items-center justify-between gap-2 font-outfit text-base font-bold text-base-content group-hover:text-primary'>
                                        <span>{item.title}</span>
                                        <PiArrowRightDuotone
                                            size={16}
                                            className='text-base-content/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary'
                                        />
                                    </h2>
                                    <p className='mt-1.5 font-mulish text-sm leading-6 text-base-content/60'>
                                        {item.text}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    )
                })}
            </div>
        </section>
    </div>
)

export default NotFound
