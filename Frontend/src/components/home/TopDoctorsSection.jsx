import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router'
import ErrorState from '../../components/common/ErrorState'
import { DoctorCardSkeleton } from '../../components/common/Skeletons'
import DoctorCard from '../../components/doctors/DoctorCard'

export default function TopDoctorsSection({
    featured,
    loading,
    error,
    onRetry,
}) {
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-16 lg:px-8'>
                <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                    <div>
                        <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                            Top rated
                        </p>
                        <h2 className='mt-3 font-outfit text-2xl md:text-3xl lg:text-4xl font-bold text-base-content'>
                            Doctors patients trust
                        </h2>
                    </div>
                    <Link
                        to='/doctors'
                        className='inline-flex items-center gap-2 font-mulish text-sm font-semibold text-primary hover:gap-3'
                    >
                        View all doctors <FaArrowRight className='text-xs' />
                    </Link>
                </div>

                <div className='mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4'>
                    {loading &&
                        Array.from({ length: 4 }).map((_, index) => (
                            <DoctorCardSkeleton key={index} />
                        ))}
                    {!loading && error && (
                        <div className='col-span-full'>
                            <ErrorState
                                error={error}
                                context='top rated doctors'
                                fallback='We could not load the doctor list.'
                                onRetry={loadDoctors}
                                compact
                            />
                        </div>
                    )}
                    {!loading && !error && featured.length === 0 && (
                        <p className='col-span-full text-sm text-base-content/60'>
                            No doctors to show yet.
                        </p>
                    )}
                    {featured.map((doctor) => (
                        <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                </div>
            </div>
        </section>
    )
}
