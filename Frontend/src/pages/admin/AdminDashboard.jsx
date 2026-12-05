// import { useMemo } from 'react';
// import { Link } from 'react-router';
// import {
//   FaCalendarAlt,
//   FaCalendarCheck,
//   FaCheckCircle,
//   FaTimesCircle,
//   FaUserMd,
// } from 'react-icons/fa';

// import ErrorState from '../../components/common/ErrorState';
// import { DashboardSkeleton } from '../../components/common/Skeletons';
// import AppointmentTable from '../../components/appointments/AppointmentTable';
// import StatCard from '../../components/dashboard/StatCard';
// import useAdminAppointments from '../../hooks/useAdminAppointments';
// import { isPastAppointment, todayISO } from '../../utils/formatDate';

// const AdminDashboard = () => {
//   const {
//     appointments,
//     doctors,
//     usersById,
//     doctorsById,
//     loading,
//     error,
//     lookupError,
//     reload,
//   } = useAdminAppointments();

//   const stats = useMemo(() => {
//     const today = todayISO();
//     const active = appointments.filter((item) => item.status !== 'cancelled');
//     return {
//       total: appointments.length,
//       today: active.filter((item) => item.appointment_date === today).length,
//       upcoming: active.filter(
//         (item) =>
//           item.status !== 'completed' &&
//           !isPastAppointment(item.appointment_date, item.start_time)
//       ).length,
//       completed: appointments.filter((item) => item.status === 'completed').length,
//       cancelled: appointments.filter((item) => item.status === 'cancelled').length,
//       doctors: doctors.length,
//       availableDoctors: doctors.filter((item) => item.is_available).length,
//     };
//   }, [appointments, doctors]);

//   if (loading) {
//     return <DashboardSkeleton />;
//   }

//   if (error) {
//     return (
//       <ErrorState
//         error={error}
//         context="the admin dashboard"
//         fallback="We could not load the booking overview."
//         onRetry={reload}
//       />
//     );
//   }

//   const cards = [
//     {
//       title: 'Total appointments',
//       value: stats.total,
//       description: `${stats.today} scheduled today`,
//       icon: FaCalendarAlt,
//       color: 'bg-primary/10 text-primary',
//     },
//     {
//       title: 'Upcoming',
//       value: stats.upcoming,
//       description: 'Not yet completed',
//       icon: FaCalendarCheck,
//       color: 'bg-info/10 text-info',
//     },
//     {
//       title: 'Completed',
//       value: stats.completed,
//       description: 'Finished visits',
//       icon: FaCheckCircle,
//       color: 'bg-success/10 text-success',
//     },
//     {
//       title: 'Cancelled',
//       value: stats.cancelled,
//       description: 'By patients or staff',
//       icon: FaTimesCircle,
//       color: 'bg-error/10 text-error',
//     },
//     {
//       title: 'Doctors',
//       value: stats.doctors,
//       description: `${stats.availableDoctors} accepting patients`,
//       icon: FaUserMd,
//       color: 'bg-secondary/10 text-secondary',
//     },
//   ];

//   return (
//     <div className="space-y-8">
//       {lookupError && (
//         <ErrorState
//           error={lookupError}
//           context="patient and doctor names"
//           fallback="Some names may be missing from the overview."
//           onRetry={reload}
//           compact
//         />
//       )}

//       <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
//         {cards.map((card) => (
//           <StatCard key={card.title} {...card} />
//         ))}
//       </div>

//       <div className="card border border-base-300 bg-base-100 shadow-sm">
//         <div className="card-body gap-4 p-5">
//           <div className="flex items-center justify-between">
//             <h2 className="text-lg font-semibold text-base-content">
//               Recent appointments
//             </h2>
//             <Link to="/admin/appointments" className="btn btn-ghost btn-sm">
//               View all
//             </Link>
//           </div>
//           <AppointmentTable
//             appointments={appointments.slice(0, 8)}
//             usersById={usersById}
//             doctorsById={doctorsById}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import { useMemo } from 'react'
import { Link } from 'react-router'

import {
    PiArrowRightDuotone,
    PiCalendarCheckDuotone,
    PiCalendarDotsDuotone,
    PiCheckCircleDuotone,
    PiStethoscopeDuotone,
    PiXCircleDuotone,
} from 'react-icons/pi'
import AppointmentTable from '../../components/appointments/AppointmentTable'
import ErrorState from '../../components/common/ErrorState'
import { DashboardSkeleton } from '../../components/common/Skeletons'
import StatCard from '../../components/dashboard/StatCard'
import useAdminAppointments from '../../hooks/useAdminAppointments'
import { isPastAppointment, todayISO } from '../../utils/formatDate'

const AdminDashboard = () => {
    const {
        appointments,
        doctors,
        usersById,
        doctorsById,
        loading,
        error,
        lookupError,
        reload,
    } = useAdminAppointments()

    const stats = useMemo(() => {
        const today = todayISO()
        const active = appointments.filter(
            (item) => item.status !== 'cancelled',
        )
        return {
            total: appointments.length,
            today: active.filter((item) => item.appointment_date === today)
                .length,
            upcoming: active.filter(
                (item) =>
                    item.status !== 'completed' &&
                    !isPastAppointment(item.appointment_date, item.start_time),
            ).length,
            completed: appointments.filter(
                (item) => item.status === 'completed',
            ).length,
            cancelled: appointments.filter(
                (item) => item.status === 'cancelled',
            ).length,
            doctors: doctors.length,
            availableDoctors: doctors.filter((item) => item.is_available)
                .length,
        }
    }, [appointments, doctors])

    if (loading) {
        return <DashboardSkeleton />
    }

    if (error) {
        return (
            <ErrorState
                error={error}
                context='the admin dashboard'
                fallback='We could not load the booking overview.'
                onRetry={reload}
            />
        )
    }

    const cards = [
        {
            title: 'Total appointments',
            value: stats.total,
            description: `${stats.today} scheduled today`,
            icon: PiCalendarDotsDuotone,
            color: 'bg-primary/10 text-primary',
        },
        {
            title: 'Upcoming',
            value: stats.upcoming,
            description: 'Not yet completed',
            icon: PiCalendarCheckDuotone,
            color: 'bg-info/10 text-info',
        },
        {
            title: 'Completed',
            value: stats.completed,
            description: 'Finished visits',
            icon: PiCheckCircleDuotone,
            color: 'bg-success/10 text-success',
        },
        {
            title: 'Cancelled',
            value: stats.cancelled,
            description: 'By patients or staff',
            icon: PiXCircleDuotone,
            color: 'bg-error/10 text-error',
        },
        {
            title: 'Doctors',
            value: stats.doctors,
            description: `${stats.availableDoctors} accepting patients`,
            icon: PiStethoscopeDuotone,
            color: 'bg-secondary/10 text-secondary',
        },
    ]

    return (
        <div className='space-y-8 font-mulish'>
            {/* Overview Heading + Quick Links */}
            <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                        Clinic overview
                    </p>
                    <h1 className='mt-1 font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                        Dashboard summary
                    </h1>
                </div>

                <div className='flex flex-wrap items-center gap-2 font-outfit'>
                    <Link
                        to='/admin/doctors'
                        className='btn btn-ghost btn-sm rounded-xl border border-base-300 text-base-content/80 hover:border-primary/40 hover:text-primary'
                    >
                        <PiStethoscopeDuotone size={14} className='text-xs' />
                        Manage doctors
                    </Link>
                    <Link
                        to='/admin/appointments'
                        className='btn btn-primary btn-sm rounded-xl shadow-sm shadow-primary/20'
                    >
                        All appointments
                        <PiArrowRightDuotone size={14} />
                    </Link>
                </div>
            </div>

            {lookupError && (
                <ErrorState
                    error={lookupError}
                    context='patient and doctor names'
                    fallback='Some names may be missing from the overview.'
                    onRetry={reload}
                    compact
                />
            )}

            {/* KPI Stat Cards */}
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
                {cards.map((card) => (
                    <StatCard key={card.title} {...card} />
                ))}
            </div>

            {/* Recent Appointments Section */}
            <div className='space-y-4'>
                <div className='flex items-center justify-between gap-3'>
                    <div>
                        <h2 className='font-outfit text-xl font-bold text-base-content'>
                            Recent appointments
                        </h2>
                        <p className='text-xs text-base-content/55'>
                            Latest 8 bookings across the clinic
                        </p>
                    </div>
                    <Link
                        to='/admin/appointments'
                        className='inline-flex items-center gap-1.5 font-outfit text-sm font-semibold text-primary transition-all hover:gap-2.5'
                    >
                        View all
                        <PiArrowRightDuotone className='text-xs' />
                    </Link>
                </div>

                <AppointmentTable
                    appointments={appointments.slice(0, 8)}
                    usersById={usersById}
                    doctorsById={doctorsById}
                />
            </div>
        </div>
    )
}

export default AdminDashboard
