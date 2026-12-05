// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { Link } from 'react-router';
// import { FaCalendarPlus } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { cancelAppointment, getMyAppointments } from '../../api/appointments';
// import ErrorState from '../../components/common/ErrorState';
// import { AppointmentCardsSkeleton } from '../../components/common/Skeletons';
// import PageHeader from '../../components/common/PageHeader';
// import AppointmentCard from '../../components/appointments/AppointmentCard';
// import useAuth from '../../hooks/useAuth';
// import useDoctorLookup from '../../hooks/useDoctorLookup';
// import { isPastAppointment } from '../../utils/formatDate';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const TABS = [
//   { key: 'upcoming', label: 'Upcoming' },
//   { key: 'past', label: 'Past' },
//   { key: 'cancelled', label: 'Cancelled' },
// ];

// const categorize = (appointment) => {
//   if (appointment.status === 'cancelled') return 'cancelled';
//   if (
//     appointment.status === 'completed' ||
//     isPastAppointment(appointment.appointment_date, appointment.start_time)
//   ) {
//     return 'past';
//   }
//   return 'upcoming';
// };

// const MyAppointments = () => {
//   const { isPatient } = useAuth();
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [tab, setTab] = useState('upcoming');
//   const [cancellingId, setCancellingId] = useState(null);

//   const loadAppointments = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       setAppointments(await getMyAppointments());
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadAppointments();
//   }, [loadAppointments]);

//   const doctorIds = useMemo(
//     () => appointments.map((item) => item.doctor_id),
//     [appointments]
//   );
//   const {
//     doctors,
//     error: doctorLookupError,
//     reload: reloadDoctorDetails,
//   } = useDoctorLookup(doctorIds);

//   const grouped = useMemo(() => {
//     const groups = { upcoming: [], past: [], cancelled: [] };
//     appointments.forEach((item) => groups[categorize(item)].push(item));
//     // Upcoming: soonest first. API already returns newest first for the others.
//     groups.upcoming.reverse();
//     return groups;
//   }, [appointments]);

//   const handleCancel = async (appointment) => {
//     setCancellingId(appointment.id);
//     try {
//       const updated = await cancelAppointment(appointment.id);
//       setAppointments((prev) =>
//         prev.map((item) => (item.id === updated.id ? updated : item))
//       );
//       toast.success('Appointment cancelled');
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the appointment', 'Could not cancel the appointment.'));
//     } finally {
//       setCancellingId(null);
//     }
//   };

//   const visible = grouped[tab];

//   return (
//     <section className="mx-auto max-w-5xl px-6 py-14 lg:px-8">
//       <PageHeader
//         eyebrow="Your bookings"
//         title="My appointments"
//         description="See upcoming visits, review past ones and cancel if your plans change."
//       />

//       {loading ? (
//         <div className="mt-10">
//           <AppointmentCardsSkeleton />
//         </div>
//       ) : error ? (
//         <div className="mt-10">
//           <ErrorState
//             error={error}
//             context="your appointments"
//             fallback="We could not load your booking history."
//             onRetry={loadAppointments}
//           />
//         </div>
//       ) : (
//         <>
//           <div role="tablist" className="tabs tabs-box mx-auto mt-10 w-fit">
//             {TABS.map((item) => (
//               <button
//                 key={item.key}
//                 type="button"
//                 role="tab"
//                 aria-selected={tab === item.key}
//                 onClick={() => setTab(item.key)}
//                 className={`tab ${tab === item.key ? 'tab-active' : ''}`}
//               >
//                 {item.label}
//                 <span className="ml-2 text-xs opacity-60">
//                   {grouped[item.key].length}
//                 </span>
//               </button>
//             ))}
//           </div>

//           {doctorLookupError && (
//             <div className="mt-6">
//               <ErrorState
//                 error={doctorLookupError}
//                 context="doctor details"
//                 fallback="Some doctor names may be missing from your appointments."
//                 onRetry={reloadDoctorDetails}
//                 compact
//               />
//             </div>
//           )}

//           {visible.length === 0 ? (
//             <div className="mt-10 flex flex-col items-center gap-4 text-center">
//               <p className="text-sm text-base-content/60">
//                 {tab === 'upcoming'
//                   ? 'You have no upcoming appointments.'
//                   : `No ${tab} appointments.`}
//               </p>
//               {tab === 'upcoming' && isPatient && (
//                 <Link to="/doctors" className="btn btn-primary">
//                   <FaCalendarPlus />
//                   Book an appointment
//                 </Link>
//               )}
//             </div>
//           ) : (
//             <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
//               {visible.map((appointment) => (
//                 <AppointmentCard
//                   key={appointment.id}
//                   appointment={appointment}
//                   doctor={doctors[appointment.doctor_id]}
//                   onCancel={
//                     isPatient && tab === 'upcoming' && appointment.status === 'confirmed'
//                       ? handleCancel
//                       : undefined
//                   }
//                   cancelling={cancellingId === appointment.id}
//                 />
//               ))}
//             </div>
//           )}
//         </>
//       )}
//     </section>
//   );
// };

// export default MyAppointments;

import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router'

import { PiCalendarDotsFill, PiCalendarPlusFill } from 'react-icons/pi'
import { cancelAppointment, getMyAppointments } from '../../api/appointments'
import AppointmentCard from '../../components/appointments/AppointmentCard'
import ErrorState from '../../components/common/ErrorState'
import { AppointmentCardsSkeleton } from '../../components/common/Skeletons'
import useAuth from '../../hooks/useAuth'
import useDoctorLookup from '../../hooks/useDoctorLookup'
import { isPastAppointment } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'

const TABS = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'past', label: 'Past' },
    { key: 'cancelled', label: 'Cancelled' },
]

const categorize = (appointment) => {
    if (appointment.status === 'cancelled') return 'cancelled'
    if (
        appointment.status === 'completed' ||
        isPastAppointment(appointment.appointment_date, appointment.start_time)
    ) {
        return 'past'
    }
    return 'upcoming'
}

const MyAppointments = () => {
    const { isPatient } = useAuth()
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [tab, setTab] = useState('upcoming')
    const [cancellingId, setCancellingId] = useState(null)

    const loadAppointments = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            setAppointments(await getMyAppointments())
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        loadAppointments()
    }, [loadAppointments])

    const doctorIds = useMemo(
        () => appointments.map((item) => item.doctor_id),
        [appointments],
    )
    const {
        doctors,
        error: doctorLookupError,
        reload: reloadDoctorDetails,
    } = useDoctorLookup(doctorIds)

    const grouped = useMemo(() => {
        const groups = { upcoming: [], past: [], cancelled: [] }
        appointments.forEach((item) => groups[categorize(item)].push(item))
        // Upcoming: soonest first. API already returns newest first for the others.
        groups.upcoming.reverse()
        return groups
    }, [appointments])

    const handleCancel = async (appointment) => {
        setCancellingId(appointment.id)
        try {
            const updated = await cancelAppointment(appointment.id)
            setAppointments((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item)),
            )
            toast.success('Appointment cancelled')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the appointment',
                    'Could not cancel the appointment.',
                ),
            )
        } finally {
            setCancellingId(null)
        }
    }

    const visible = grouped[tab]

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
                        Your bookings
                    </span>
                    <h1 className='mt-4 font-outfit text-4xl font-bold tracking-tight text-base-content sm:text-5xl'>
                        My appointments
                    </h1>
                    <p className='mx-auto mt-4 max-w-xl font-mulish text-base leading-7 text-base-content/70'>
                        See upcoming visits, review past ones, and cancel if
                        your plans change.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className='relative z-10 mx-auto max-w-5xl px-6 pb-24 lg:px-8'>
                {loading ? (
                    <div className='mt-10'>
                        <AppointmentCardsSkeleton />
                    </div>
                ) : error ? (
                    <div className='mt-10'>
                        <ErrorState
                            error={error}
                            context='your appointments'
                            fallback='We could not load your booking history.'
                            onRetry={loadAppointments}
                        />
                    </div>
                ) : (
                    <>
                        {/* Floating Pill Tabs Bar */}
                        <div className='-mt-7 flex justify-center'>
                            <div
                                role='tablist'
                                className='inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-base-300/80 bg-base-100 p-1.5 shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.08)]'
                            >
                                {TABS.map((item) => {
                                    const active = tab === item.key
                                    return (
                                        <button
                                            key={item.key}
                                            type='button'
                                            role='tab'
                                            aria-selected={active}
                                            onClick={() => setTab(item.key)}
                                            className={`flex items-center gap-2 rounded-xl px-4 py-2 font-outfit text-sm font-semibold transition-all duration-200 ${
                                                active
                                                    ? 'bg-primary text-primary-content shadow-sm'
                                                    : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                                            }`}
                                        >
                                            <span>{item.label}</span>
                                            <span
                                                className={`rounded-full px-2 py-0.5 font-mulish text-xs font-bold ${
                                                    active
                                                        ? 'bg-white/20 text-primary-content'
                                                        : 'bg-base-200 text-base-content/60'
                                                }`}
                                            >
                                                {grouped[item.key].length}
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {doctorLookupError && (
                            <div className='mt-6'>
                                <ErrorState
                                    error={doctorLookupError}
                                    context='doctor details'
                                    fallback='Some doctor names may be missing from your appointments.'
                                    onRetry={reloadDoctorDetails}
                                    compact
                                />
                            </div>
                        )}

                        {visible.length === 0 ? (
                            <div className='card mt-10 rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11)]'>
                                <div className='card-body items-center gap-3 p-12 text-center'>
                                    <span className='flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary'>
                                        <PiCalendarDotsFill size={35} />
                                    </span>
                                    <h2 className='mt-1 font-outfit text-xl font-bold text-base-content'>
                                        {tab === 'upcoming'
                                            ? 'No upcoming appointments'
                                            : `No ${tab} appointments`}
                                    </h2>
                                    <p className='max-w-md font-mulish text-sm text-base-content/60'>
                                        {tab === 'upcoming'
                                            ? 'You have no upcoming visits scheduled right now. Browse our verified doctors to book one.'
                                            : `You don't have any ${tab} appointments to display here yet.`}
                                    </p>
                                    {tab === 'upcoming' && isPatient && (
                                        <Link
                                            to='/doctors'
                                            className='btn btn-primary mt-3 rounded-xl px-6 font-outfit shadow-md shadow-primary/20'
                                        >
                                            <PiCalendarPlusFill size={20} />
                                            Book an appointment
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
                                {visible.map((appointment) => (
                                    <AppointmentCard
                                        key={appointment.id}
                                        appointment={appointment}
                                        doctor={doctors[appointment.doctor_id]}
                                        onCancel={
                                            isPatient &&
                                            tab === 'upcoming' &&
                                            appointment.status === 'confirmed'
                                                ? handleCancel
                                                : undefined
                                        }
                                        cancelling={
                                            cancellingId === appointment.id
                                        }
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    )
}

export default MyAppointments
