import {
    PiCalendarCheckThin,
    PiMagnifyingGlassThin,
    PiShieldCheckThin,
    PiUserCheckThin,
} from 'react-icons/pi'
import heroImage from '../../assets/hero-img.png'
import SelectInput from '../../components/form/SelectInput'

export default function HeroSection({
    specialty,
    setSpecialty,
    city,
    setCity,
    specialties,
    cities,
    onSearch,
}) {
    return (
        <section className='relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-base-200 after:absolute after:left-0 after:-top-100 after:-z-10 after:h-800 after:w-800 after:bg-[url(/shape-2.png)] after:bg-contain after:bg-no-repeat after:content-[""]'>
            <div className='mx-auto grid max-w-7xl items-center gap-10 px-6 pt-28 pb-16 sm:pt-32 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24'>
                <div>
                    <span className='badge badge-outline badge-primary font-mulish text-xs shadow-sm'>
                        Trusted by 12,000+ patients
                    </span>

                    <h1 className='mt-5 font-outfit text-4xl font-bold leading-tight tracking-tight text-base-content sm:text-5xl'>
                        Book your doctor&apos;s appointment in minutes
                    </h1>

                    <p className='mt-5 max-w-xl font-mulish text-base leading-7 text-base-content/60'>
                        Find verified specialists near you, see their real
                        availability, and lock in a time that works — without a
                        single phone call.
                    </p>

                    <form
                        onSubmit={onSearch}
                        className='mt-8 rounded-2xl bg-base-100 p-3 shadow-sm'
                    >
                        <div className='grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]'>
                            <SelectInput
                                aria-label='Specialty'
                                value={specialty}
                                onChange={(event) =>
                                    setSpecialty(event.target.value)
                                }
                                className='cursor-pointer border border-base-300 font-mulish text-xs'
                            >
                                <option value=''>All specialties</option>
                                {specialties.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </SelectInput>

                            <SelectInput
                                aria-label='City'
                                value={city}
                                onChange={(event) =>
                                    setCity(event.target.value)
                                }
                                className='cursor-pointer border border-base-300 font-mulish text-xs'
                            >
                                <option value=''>All cities</option>
                                {cities.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </SelectInput>

                            <button
                                type='submit'
                                className='btn btn-primary w-full sm:w-auto'
                            >
                                <PiMagnifyingGlassThin
                                    size={16}
                                    className='text-primary-content'
                                />
                                <span className='font-outfit'>Search</span>
                            </button>
                        </div>
                    </form>

                    <div className='mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mulish text-xs text-base-content/60'>
                        <span className='inline-flex items-center gap-2'>
                            <PiUserCheckThin
                                size={16}
                                className='text-primary'
                            />
                            Verified profiles
                        </span>
                        <span className='inline-flex items-center gap-2'>
                            <PiCalendarCheckThin
                                size={16}
                                className='text-primary'
                            />
                            Instant booking
                        </span>
                        <span className='inline-flex items-center gap-2'>
                            <PiShieldCheckThin
                                size={16}
                                className='text-primary'
                            />
                            Free cancellation
                        </span>
                    </div>
                </div>

                <div className='flex justify-center'>
                    <img
                        src={heroImage}
                        alt='Doctor appointment booking illustration'
                        className='h-auto w-72 max-w-full object-contain sm:w-96 lg:w-110'
                    />
                </div>
            </div>
        </section>
    )
}
