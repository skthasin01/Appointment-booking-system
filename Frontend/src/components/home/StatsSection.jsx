import {
    PiCalendarCheckThin,
    PiStarThin,
    PiStethoscopeThin,
    PiUserCircleCheckThin,
} from 'react-icons/pi'
import { Bar } from '../../components/common/Skeletons'

export default function StatsSection({
    doctorsCount,
    specialtiesCount,
    averageRating,
    loading,
}) {
    const stats = [
        {
            value: doctorsCount,
            label: 'Verified doctors',
            icon: PiUserCircleCheckThin,
            loading,
        },
        {
            value: specialtiesCount,
            label: 'Specialties',
            icon: PiStethoscopeThin,
            loading,
        },
        {
            value: '12k+',
            label: 'Appointments booked',
            icon: PiCalendarCheckThin,
        },
        {
            value: averageRating,
            label: 'Average rating',
            icon: PiStarThin,
            loading,
        },
    ]
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-16 lg:px-8'>
                <div className='mx-auto max-w-2xl text-center'>
                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                        Why choose us
                    </p>
                    <h2 className='mt-3 font-outfit text-3xl md:text-4xl lg:text-5xl font-bold text-base-content'>
                        Trusted by thousands of patients
                    </h2>
                </div>

                <div className='mt-12 grid gap-5 grid-cols-2 md:grid-cols-4'>
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className='card bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),rgba(32,168,111,0.11)_0px_12px_90px_0px]'
                        >
                            <div className='card-body items-center gap-2 px-4 md:py-12 text-center'>
                                <span className='flex h-20 w-20 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                                    <stat.icon size={36} />
                                </span>
                                <p className='flex h-8 items-center justify-center font-outfit text-2xl font-bold text-base-content'>
                                    {stat.loading ? (
                                        <Bar className='h-7 w-16 rounded-lg' />
                                    ) : (
                                        stat.value
                                    )}
                                </p>
                                <p className='font-mulish text-sm text-base-content/60'>
                                    {stat.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
