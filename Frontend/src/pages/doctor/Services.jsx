// import { FaMapMarkerAlt, FaStar, FaUserMd } from 'react-icons/fa';

// import DoctorAvatar from '../../components/doctors/DoctorAvatar';
// import DoctorProfileEditor from '../../components/doctors/DoctorProfileEditor';
// import ErrorState from '../../components/common/ErrorState';
// import { ProfileSkeleton } from '../../components/common/Skeletons';
// import useDoctorProfile from '../../hooks/useDoctorProfile';

// const Services = () => {
//   const { doctor, setDoctor, loading, error } = useDoctorProfile();

//   if (loading) {
//     return <ProfileSkeleton />;
//   }

//   if (error || !doctor) {
//     return (
//       <ErrorState
//         error={error || 'Doctor profile not found.'}
//         context="your practice details"
//         fallback="We could not load your doctor profile."
//       />
//     );
//   }

//   return (
//     <div className="space-y-5">
//       <div className="card border border-base-300 bg-base-100 shadow-sm">
//         <div className="card-body gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-center gap-4">
//             <DoctorAvatar
//               name={doctor.name}
//               imageUrl={doctor.image_url}
//               size="lg"
//             />
//             <div>
//               <div className="flex items-center gap-2">
//                 <FaUserMd className="text-primary" />
//                 <h1 className="text-lg font-semibold text-base-content">
//                   My Practice
//                 </h1>
//               </div>
//               <p className="mt-1 text-sm text-base-content/60">{doctor.name}</p>
//               <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-base-content/60">
//                 <span className="inline-flex items-center gap-2">
//                   <FaStar className="text-warning" />
//                   {Number(doctor.rating ?? 0).toFixed(1)} ({doctor.reviews_count ?? 0}{' '}
//                   reviews)
//                 </span>
//                 {doctor.location && (
//                   <span className="inline-flex items-center gap-2">
//                     <FaMapMarkerAlt />
//                     {doctor.location}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>
//           <span
//             className={`badge badge-soft rounded-full ${
//               doctor.is_available ? 'badge-success' : 'badge-error'
//             }`}
//           >
//             {doctor.is_available ? 'Accepting bookings' : 'Bookings paused'}
//           </span>
//         </div>
//       </div>

//       <DoctorProfileEditor doctor={doctor} onSaved={setDoctor} />
//     </div>
//   );
// };

// export default Services;

import { FaMapMarkerAlt, FaStar, FaUserMd } from 'react-icons/fa'

import ErrorState from '../../components/common/ErrorState'
import { ProfileSkeleton } from '../../components/common/Skeletons'
import DoctorAvatar from '../../components/doctors/DoctorAvatar'
import DoctorProfileEditor from '../../components/doctors/DoctorProfileEditor'
import useDoctorProfile from '../../hooks/useDoctorProfile'

const Services = () => {
    const { doctor, setDoctor, loading, error } = useDoctorProfile()

    if (loading) {
        return <ProfileSkeleton />
    }

    if (error || !doctor) {
        return (
            <ErrorState
                error={error || 'Doctor profile not found.'}
                context='your practice details'
                fallback='We could not load your doctor profile.'
            />
        )
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                    <h1 className='font-outfit text-2xl font-bold tracking-tight text-base-content'>
                        My Practice
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Manage your public profile, specialty details,
                        consultation fees, and booking availability.
                    </p>
                </div>

                <span
                    className={`inline-flex w-fit items-center gap-2 rounded-xl border px-3.5 py-1.5 font-outfit text-xs font-semibold ${
                        doctor.is_available
                            ? 'border-success/25 bg-success/10 text-success'
                            : 'border-error/25 bg-error/10 text-error'
                    }`}
                >
                    <span
                        className={`h-2 w-2 rounded-full ${
                            doctor.is_available ? 'bg-success' : 'bg-error'
                        }`}
                    />
                    {doctor.is_available
                        ? 'Accepting bookings'
                        : 'Bookings paused'}
                </span>
            </div>

            {/* Practice Overview Card */}
            <div className='overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.11)]'>
                <div className='flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between'>
                    <div className='flex items-center gap-4'>
                        <DoctorAvatar
                            name={doctor.name}
                            imageUrl={doctor.image_url}
                            size='lg'
                        />
                        <div className='min-w-0'>
                            <div className='flex flex-wrap items-center gap-2'>
                                <h2 className='truncate font-outfit text-xl font-bold text-base-content'>
                                    {doctor.name}
                                </h2>
                                {doctor.specialty && (
                                    <span className='inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-2.5 py-0.5 font-outfit text-xs font-semibold text-primary'>
                                        <FaUserMd className='text-[11px]' />
                                        {doctor.specialty}
                                    </span>
                                )}
                            </div>

                            <div className='mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-base-content/65'>
                                <span className='inline-flex items-center gap-1.5 font-medium text-base-content/80'>
                                    <FaStar className='text-warning' />
                                    <span className='font-outfit font-semibold text-base-content'>
                                        {Number(doctor.rating ?? 0).toFixed(1)}
                                    </span>
                                    <span className='text-base-content/60'>
                                        ({doctor.reviews_count ?? 0}{' '}
                                        {doctor.reviews_count === 1
                                            ? 'review'
                                            : 'reviews'}
                                        )
                                    </span>
                                </span>

                                {doctor.location && (
                                    <span className='inline-flex items-center gap-1.5'>
                                        <FaMapMarkerAlt className='text-primary' />
                                        {doctor.location}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {doctor.consultation_fee != null && (
                        <div className='flex items-center gap-3 rounded-xl border border-base-300 bg-base-200/60 px-4 py-2.5 sm:text-right'>
                            <div>
                                <p className='text-[11px] font-semibold uppercase tracking-wider text-base-content/50'>
                                    Consultation Fee
                                </p>
                                <p className='font-outfit text-lg font-bold text-primary'>
                                    $
                                    {Number(doctor.consultation_fee).toFixed(0)}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Practice Profile Editor */}
            <DoctorProfileEditor doctor={doctor} onSaved={setDoctor} />
        </div>
    )
}

export default Services
