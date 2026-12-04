import {
    PiCalendarCheckThin,
    PiHandHeartThin,
    PiQuotesThin,
    PiShieldCheckThin,
    PiUserCheckThin,
} from 'react-icons/pi'
import { Link } from 'react-router'

const values = [
    {
        icon: PiHandHeartThin,
        title: 'Patients first',
        text: 'Every decision starts with the person waiting for care, not the paperwork around it.',
    },
    {
        icon: PiUserCheckThin,
        title: 'Verified care',
        text: 'Doctors are reviewed before their profiles go live, so you know who you are booking.',
    },
    {
        icon: PiShieldCheckThin,
        title: 'Transparent',
        text: 'Clear fees, real availability, and no hidden steps between you and your appointment.',
    },
    {
        icon: PiCalendarCheckThin,
        title: 'Simple by design',
        text: 'A calm booking flow that gets out of the way and respects your time.',
    },
]

const missionStats = [
    { value: '500+', label: 'Doctors onboarded' },
    { value: '40+', label: 'Specialties covered' },
    { value: '12k+', label: 'Appointments booked' },
    { value: '4.9', label: 'Average rating' },
]

const About = () => {
    return (
        <div className='min-h-screen bg-base-200'>
            {/* Tall Tinted Clinical Header Banner (clears fixed navbar cleanly) */}
            <section className='relative isolate overflow-hidden border-b border-base-300/70 bg-linear-to-br from-primary/15 via-primary/5 to-base-200 pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-24'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 right-10 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 left-10 -z-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl'
                />

                <div className='mx-auto max-w-3xl px-6 text-center lg:px-8'>
                    <span className='badge badge-outline badge-primary bg-base-100/80 font-mulish text-xs font-semibold uppercase tracking-wider shadow-sm'>
                        About us
                    </span>
                    <h1 className='mt-4 font-outfit text-4xl font-bold tracking-tight text-base-content sm:text-5xl'>
                        Healthcare scheduling that respects your time
                    </h1>
                    <p className='mx-auto mt-4 max-w-2xl font-mulish text-base leading-7 text-base-content/70'>
                        AppointEase connects patients with verified doctors and
                        turns the appointment booking process into something you
                        can finish in a minute.
                    </p>
                </div>
            </section>

            {/* Mission + Stats & Testimonial */}
            <section className='mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8'>
                <div>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                        Our mission
                    </p>
                    <h2 className='mt-3 font-outfit text-3xl font-bold tracking-tight text-base-content sm:text-4xl'>
                        Make booking care effortless for everyone
                    </h2>
                    <p className='mt-5 font-mulish text-base leading-7 text-base-content/65'>
                        Booking a doctor should not mean phone tag, waiting
                        rooms, and paper slips. We built AppointEase so a
                        patient can find the right specialist, see genuine open
                        slots, and confirm an appointment in a few taps.
                    </p>
                    <p className='mt-4 font-mulish text-base leading-7 text-base-content/65'>
                        For clinics, it means fewer missed calls and a schedule
                        that runs itself. For patients, it means care that fits
                        around real life.
                    </p>

                    <ul className='mt-6 space-y-3 font-mulish'>
                        {[
                            'Verified doctor profiles you can trust',
                            'Real-time availability with no double bookings',
                            'One place to manage every appointment',
                        ].map((item) => (
                            <li
                                key={item}
                                className='flex items-start gap-3 text-sm text-base-content/75'
                            >
                                <PiUserCheckThin
                                    size={18}
                                    className='mt-0.5 flex-none text-primary'
                                />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)]'>
                    <div className='card-body gap-6 p-6 sm:p-8'>
                        <div className='grid grid-cols-2 gap-4'>
                            {missionStats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className='rounded-xl bg-base-200/80 p-5 text-center'
                                >
                                    <p className='font-outfit text-3xl font-bold text-base-content'>
                                        {stat.value}
                                    </p>
                                    <p className='mt-1 font-mulish text-xs text-base-content/60'>
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className='rounded-2xl border border-base-300/70 bg-base-200/70 p-6'>
                            <PiQuotesThin
                                size={28}
                                className='rotate-180 text-primary'
                            />
                            <p className='mt-2 font-mulish text-sm leading-6 text-base-content/75'>
                                Booking my mother&apos;s cardiology appointment
                                took less than a minute. No phone calls, no
                                waiting.
                            </p>
                            <div className='mt-3'>
                                <p className='font-outfit text-sm font-bold text-base-content'>
                                    Nusrat Jahan
                                </p>
                                <p className='font-mulish text-xs text-base-content/55'>
                                    Patient
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Grid */}
            <section className='mx-auto max-w-7xl px-6 py-16 lg:px-8'>
                <div className='mx-auto max-w-2xl text-center'>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                        What we stand for
                    </p>
                    <h2 className='mt-3 font-outfit text-3xl font-bold tracking-tight text-base-content sm:text-4xl'>
                        The values behind every booking
                    </h2>
                </div>

                <div className='mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                    {values.map((value) => (
                        <div
                            key={value.title}
                            className='card rounded-2xl bg-base-100 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)]'
                        >
                            <div className='card-body gap-4 p-6'>
                                <span className='flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-xl text-primary'>
                                    <value.icon size={24} />
                                </span>
                                <h3 className='font-outfit text-lg font-bold text-base-content'>
                                    {value.title}
                                </h3>
                                <p className='font-mulish text-sm leading-6 text-base-content/65'>
                                    {value.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom CTA Card */}
            <section className='mx-auto max-w-7xl px-6 pt-8 pb-24 lg:px-8'>
                <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)]'>
                    <div className='card-body items-center gap-4 p-10 text-center sm:p-12'>
                        <h2 className='font-outfit text-3xl font-bold tracking-tight text-base-content sm:text-4xl'>
                            Join AppointEase today
                        </h2>
                        <p className='max-w-xl font-mulish text-base text-base-content/65'>
                            Whether you are booking care or providing it,
                            everything starts with a free account.
                        </p>
                        <div className='mt-2 flex flex-col gap-3 sm:flex-row'>
                            <Link
                                to='/register'
                                className='btn btn-primary rounded-xl px-6 font-outfit shadow-md shadow-primary/20'
                            >
                                Create free account
                            </Link>
                            <Link
                                to='/contact'
                                className='btn btn-outline rounded-xl px-6 font-outfit'
                            >
                                Talk to us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About
