import { FaArrowRight } from 'react-icons/fa'
import { PiArrowRight } from 'react-icons/pi'
import { Link } from 'react-router'
import cardiologyImage from '../../assets/specialities/cardiology.jpg'
import dermatologyImage from '../../assets/specialities/dermatology.jpg'
import neurologyImage from '../../assets/specialities/neurology.jpg'
import ophthalmologyImage from '../../assets/specialities/ophthalmology.jpg'
import orthopedicImage from '../../assets/specialities/orthopedic.jpg'
import { Bar } from '../../components/common/Skeletons'
const specialtyImages = {
    Cardiology: cardiologyImage,
    Neurology: neurologyImage,
    Orthopedic: orthopedicImage,
    Dermatology: dermatologyImage,
    Ophthalmology: ophthalmologyImage,
    'Eye Care': '/images/specialties/eye-care.jpg',
    'General Medicine': '/images/specialties/general-medicine.jpg',
    'Family Medicine': '/images/specialties/family-medicine.jpg',
}

export default function SpecialtiesSection({ specialties, doctors, loading }) {
    return (
        <section className='bg-base-200 py-10'>
            <div className='mx-auto max-w-7xl px-6 md:py-16 lg:px-8'>
                <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                    <div>
                        <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-primary'>
                            Specialties
                        </p>
                        <h2 className='mt-3 font-outfit text-2xl md:text-3xl lg:text-4xl font-bold text-base-content'>
                            Browse care by specialty
                        </h2>
                    </div>
                    <Link
                        to='/doctors'
                        className='inline-flex items-center gap-2 font-mulish text-sm font-semibold text-primary hover:gap-3'
                    >
                        View all doctors <FaArrowRight className='text-xs' />
                    </Link>
                </div>

                <div className='mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'>
                    {loading &&
                        Array.from({ length: 4 }).map((_, index) => (
                            <Bar key={index} className='h-36 rounded-box' />
                        ))}
                    {!loading && specialties.length === 0 && (
                        <p className='col-span-full font-mulish text-sm text-base-content/60'>
                            No specialties to show yet.
                        </p>
                    )}
                    {specialties.map((name) => {
                        const imageSrc =
                            specialtyImages[name] ||
                            '<PiStethoscopeThin size={28} />' // Default image if not found
                        const count = doctors.filter(
                            (doctor) => doctor.specialty === name,
                        ).length

                        return (
                            <Link
                                key={name}
                                to={`/doctors?specialty=${encodeURIComponent(name)}`}
                                className='group relative overflow-hidden rounded-2xl border border-base-300/70 bg-base-100 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_8px_60px_0_rgba(32, 168, 111, 0.11),rgba(32, 168, 111, 0.11)_0px_12px_90px_0px]'
                            >
                                <div className='relative aspect-4/5 w-full overflow-hidden bg-linear-to-br from-primary/20 via-base-200 to-secondary/20'>
                                    {imageSrc ? (
                                        <img
                                            src={imageSrc}
                                            alt={name}
                                            loading='lazy'
                                            onError={(e) => {
                                                e.currentTarget.style.display =
                                                    'none'
                                            }}
                                            className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105'
                                        />
                                    ) : (
                                        <div className='flex h-full w-full items-center justify-center bg-base-200'>
                                            <PiStethoscopeThin size={56} />
                                        </div>
                                    )}

                                    <div className='absolute inset-0 bg-linear-to-t from-black/50 via-black/20 to-transparent' />

                                    <span className='badge badge-sm absolute top-3 right-3 bg-base-100/90 font-mulish text-xs text-base-content shadow-sm backdrop-blur-sm'>
                                        {count} doctor{count === 1 ? '' : 's'}
                                    </span>
                                    <div className='absolute inset-x-0 bottom-0 flex items-center justify-between p-4'>
                                        <div>
                                            <h3 className='font-outfit text-lg font-semibold text-base-100'>
                                                {name}
                                            </h3>
                                            <p className='mt-0.5 font-mulish text-xs text-base-100/80'>
                                                Book a specialist
                                            </p>
                                        </div>
                                        <span className='flex h-8 w-8 items-center justify-center rounded-full bg-base-100/70 text-base-content/50 transition-colors group-hover:bg-primary group-hover:text-base-100'>
                                            <PiArrowRight
                                                className='text-base-content/50'
                                                size={20}
                                            />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
