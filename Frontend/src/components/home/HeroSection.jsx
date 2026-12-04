// import {
//     PiCalendarCheckThin,
//     PiMagnifyingGlassThin,
//     PiShieldCheckThin,
//     PiUserCheckThin,
// } from 'react-icons/pi'
// import heroImage from '../../assets/hero-img.png'
// import SelectInput from '../../components/form/SelectInput'

// export default function HeroSection({
//     specialty,
//     setSpecialty,
//     city,
//     setCity,
//     specialties,
//     cities,
//     onSearch,
// }) {
//     return (
//         <section className='h-screen w-full flex items-center justify-center bg-base-200 relative after:content-[""] after:w-800 after:h-800 isolate after:bg-[url(/shape-2.png)] after:absolute after:left-0 after:-top-100 overflow-hidden after:-z-10 after:bg-no-repeat after:bg-contain'>
//             <div className='mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24'>
//                 <div>
//                     <span className='font-mulish text-xs badge badge-outline badge-primary shadow-sm'>
//                         Trusted by 12,000+ patients
//                     </span>

//                     <h1 className='font-outfit font-bold mt-5 text-4xl leading-tight tracking-tight text-base-content sm:text-5xl'>
//                         Book your doctor&apos;s appointment in minutes
//                     </h1>

//                     <p className='font-mulish mt-5 max-w-xl text-base leading-7 text-base-content/60'>
//                         Find verified specialists near you, see their real
//                         availability, and lock in a time that works — without a
//                         single phone call.
//                     </p>

//                     <form
//                         onSubmit={onSearch}
//                         className='mt-8 rounded-2xl bg-base-100 p-3'
//                     >
//                         <div className='grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]'>
//                             <SelectInput
//                                 aria-label='Specialty'
//                                 value={specialty}
//                                 onChange={(event) =>
//                                     setSpecialty(event.target.value)
//                                 }
//                                 className='font-mulish text-xs border border-base-300 cursor-pointer'
//                             >
//                                 <option value=''>All specialties</option>
//                                 {specialties.map((item) => (
//                                     <option key={item} value={item}>
//                                         {item}
//                                     </option>
//                                 ))}
//                             </SelectInput>

//                             <SelectInput
//                                 aria-label='City'
//                                 value={city}
//                                 onChange={(event) =>
//                                     setCity(event.target.value)
//                                 }
//                                 className='font-mulish text-xs border border-base-300 cursor-pointer'
//                             >
//                                 <option value=''>All cities</option>
//                                 {cities.map((item) => (
//                                     <option key={item} value={item}>
//                                         {item}
//                                     </option>
//                                 ))}
//                             </SelectInput>

//                             <button
//                                 type='submit'
//                                 className='btn btn-primary w-full sm:w-auto'
//                             >
//                                 <PiMagnifyingGlassThin
//                                     size={16}
//                                     className='text-base-100'
//                                 />
//                                 <span className='hidden sm:inline font-outfit'>
//                                     Search
//                                 </span>
//                             </button>
//                         </div>
//                     </form>

//                     <div className='font-mulish mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-base-content/60'>
//                         <span className='inline-flex items-center gap-2'>
//                             <PiUserCheckThin
//                                 size={16}
//                                 className='text-primary'
//                             />
//                             Verified profiles
//                         </span>
//                         <span className='inline-flex items-center gap-2'>
//                             <PiCalendarCheckThin
//                                 size={16}
//                                 className='text-primary'
//                             />
//                             Instant booking
//                         </span>
//                         <span className='inline-flex items-center gap-2'>
//                             <PiShieldCheckThin
//                                 size={16}
//                                 className='text-primary'
//                             />
//                             Free cancellation
//                         </span>
//                     </div>
//                 </div>

//                 <div className='flex justify-center'>
//                     <img
//                         src={heroImage}
//                         alt='hero image'
//                         className='w-110 h-auto object-contain'
//                     />
//                 </div>

//                 {/* <div className='card border border-base-300 bg-base-100 shadow-sm'>
//                         {loading ? (
//                             <div
//                                 className='card-body gap-4 p-6'
//                                 role='status'
//                                 aria-label='Loading featured doctor'
//                                 aria-busy='true'
//                             >
//                                 <Bar className='h-14 w-full rounded-xl' />
//                                 <Bar className='h-24 w-full rounded-xl' />
//                                 <Bar className='h-12 w-full rounded-xl' />
//                             </div>
//                         ) : error ? (
//                             <div className='p-6'>
//                                 <ErrorState
//                                     error={error}
//                                     context='doctors'
//                                     fallback='We could not load the featured doctors.'
//                                     onRetry={loadDoctors}
//                                     compact
//                                 />
//                             </div>
//                         ) : !spotlight ? (
//                             <div className='card-body items-center gap-3 p-8 text-center'>
//                                 <FaUserMd className='text-3xl text-base-content/30' />
//                                 <p className='text-sm text-base-content/60'>
//                                     No doctors are accepting bookings right now.
//                                 </p>
//                                 <Link
//                                     to='/doctors'
//                                     className='btn btn-ghost btn-sm'
//                                 >
//                                     Browse doctors
//                                 </Link>
//                             </div>
//                         ) : (
//                             <div className='card-body gap-5 p-6'>
//                                 <div className='flex items-center gap-4'>
//                                     <DoctorAvatar
//                                         name={spotlight.name}
//                                         imageUrl={spotlight.image_url}
//                                     />
//                                     <div className='min-w-0 flex-1'>
//                                         <Link
//                                             to={`/doctors/${spotlight.id}`}
//                                             className='block truncate font-semibold text-base-content hover:text-primary'
//                                         >
//                                             {spotlight.name}
//                                         </Link>
//                                         <p className='truncate text-sm text-base-content/60'>
//                                             {spotlight.specialty} ·{' '}
//                                             {cityOf(spotlight.location)}
//                                         </p>
//                                     </div>
//                                     <span className='badge badge-soft badge-success rounded-full'>
//                                         Available
//                                     </span>
//                                 </div>

//                                 <div>
//                                     <div className='flex items-center justify-between gap-2'>
//                                         <p className='text-xs font-semibold uppercase tracking-wider text-base-content/50'>
//                                             Next slots
//                                         </p>
//                                         <p className='text-xs text-base-content/50'>
//                                             {slotDate
//                                                 ? formatDate(slotDate)
//                                                 : ''}
//                                         </p>
//                                     </div>
//                                     {slotsLoading ? (
//                                         <div
//                                             className='mt-3 grid grid-cols-2 gap-2 xs:grid-cols-3'
//                                             role='status'
//                                             aria-label='Loading available slots'
//                                             aria-busy='true'
//                                         >
//                                             {Array.from({ length: 6 }).map(
//                                                 (_, index) => (
//                                                     <Bar
//                                                         key={index}
//                                                         className='h-9 rounded-lg'
//                                                     />
//                                                 ),
//                                             )}
//                                         </div>
//                                     ) : slotsError ? (
//                                         <div className='mt-3'>
//                                             <ErrorState
//                                                 error={slotsError}
//                                                 context='available slots'
//                                                 fallback="We could not check this doctor's next openings."
//                                                 onRetry={() =>
//                                                     setSlotRetry(
//                                                         (value) => value + 1,
//                                                     )
//                                                 }
//                                                 compact
//                                             />
//                                         </div>
//                                     ) : heroTimes.length === 0 ? (
//                                         <p className='mt-3 text-sm text-base-content/60'>
//                                             No free slots in the next two weeks.
//                                         </p>
//                                     ) : (
//                                         <div className='mt-3 grid grid-cols-2 gap-2 xs:grid-cols-3'>
//                                             {heroTimes.map((slot) => {
//                                                 const isSelected =
//                                                     heroSlot?.start_time ===
//                                                     slot.start_time

//                                                 return (
//                                                     <button
//                                                         key={slot.start_time}
//                                                         type='button'
//                                                         onClick={() =>
//                                                             setHeroSlot(slot)
//                                                         }
//                                                         aria-pressed={
//                                                             isSelected
//                                                         }
//                                                         className={`rounded-lg border px-2 py-2 text-center text-xs font-medium transition-colors ${
//                                                             isSelected
//                                                                 ? 'border-primary bg-primary/10 text-primary'
//                                                                 : 'border-base-300 bg-base-200 text-base-content/70 hover:border-primary/40 hover:bg-base-100'
//                                                         }`}
//                                                     >
//                                                         {formatTime(
//                                                             slot.start_time,
//                                                         )}
//                                                     </button>
//                                                 )
//                                             })}
//                                         </div>
//                                     )}
//                                 </div>

//                                 <div className='flex items-center justify-between rounded-xl bg-base-200 p-3 text-sm text-base-content/70'>
//                                     <span className='inline-flex items-center gap-2'>
//                                         <FaClock className='text-primary' />৳
//                                         {spotlight.consultation_fee} per visit
//                                         {heroSlot && (
//                                             <span className='text-base-content/40'>
//                                                 ·{' '}
//                                                 {formatTime(
//                                                     heroSlot.start_time,
//                                                 )}
//                                             </span>
//                                         )}
//                                     </span>
//                                     <button
//                                         type='button'
//                                         onClick={handleBook}
//                                         className='btn btn-primary btn-sm'
//                                     >
//                                         Book
//                                     </button>
//                                 </div>

//                                 <div className='flex items-center gap-2 rounded-xl bg-base-200 p-3 text-sm text-base-content/70'>
//                                     <FaShieldAlt className='flex-none text-primary' />
//                                     {spotlight.free_cancellation
//                                         ? 'Free cancellation'
//                                         : `Cancellation fee: ৳${spotlight.cancellation_fee}`}
//                                 </div>
//                             </div>
//                         )}
//                     </div> */}
//             </div>
//         </section>
//     )
// }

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
