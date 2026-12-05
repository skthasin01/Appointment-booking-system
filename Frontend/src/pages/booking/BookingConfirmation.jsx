// import { Link, useLocation } from "react-router";

// import BookingSuccess from "../../components/booking/BookingSuccess";
// import BookingSummary from "../../components/booking/BookingSummary";
// import useAuth from "../../hooks/useAuth";
// import { formatDate, formatTimeRange } from "../../utils/formatDate";

// const STATUS_LABELS = {
//   confirmed: "Confirmed",
//   checked_in: "Checked in",
//   in_consultation: "In consultation",
//   completed: "Completed",
//   cancelled: "Cancelled",
// };

// const BookingConfirmation = () => {
//   const { state } = useLocation();
//   const { user } = useAuth();

//   const appointment = state?.appointment;
//   const doctor = state?.doctor;

//   // Reached directly (e.g. page refresh) — there is no booking in router state
//   if (!appointment) {
//     return (
//       <div className="bg-base-200 px-4 py-20">
//         <div className="card mx-auto max-w-md border border-base-300 bg-base-100 p-8 text-center shadow-sm">
//           <h1 className="text-xl font-bold text-base-content">
//             No booking to show
//           </h1>
//           <p className="mt-2 text-sm text-base-content/60">
//             Your appointments are always available in My Appointments.
//           </p>
//           <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//             <Link to="/my-appointments" className="btn btn-primary flex-1">
//               My Appointments
//             </Link>
//             <Link to="/doctors" className="btn btn-ghost flex-1">
//               Find a doctor
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const booking = {
//     bookingId: `APT-${appointment.id}`,
//     customer: user?.name,
//     service: doctor
//       ? `${doctor.name}${doctor.specialty ? ` · ${doctor.specialty}` : ""}`
//       : `Doctor #${appointment.doctor_id}`,
//     date: formatDate(appointment.appointment_date, {
//       weekday: "long",
//       month: "long",
//       day: "numeric",
//       year: "numeric",
//     }),
//     time: formatTimeRange(appointment.start_time, appointment.end_time),
//     status: STATUS_LABELS[appointment.status] || appointment.status,
//   };

//   return (
//     <div className="bg-base-200 px-4 py-12">
//       <div className="mx-auto max-w-2xl space-y-6">
//         <BookingSuccess />

//         <BookingSummary booking={booking} />
//       </div>
//     </div>
//   );
// };

// export default BookingConfirmation;

import { FaCalendarAlt } from 'react-icons/fa'
import { Link, useLocation } from 'react-router'

import BookingSuccess from '../../components/booking/BookingSuccess'
import BookingSummary from '../../components/booking/BookingSummary'
import useAuth from '../../hooks/useAuth'
import { formatDate, formatTimeRange } from '../../utils/formatDate'

const STATUS_LABELS = {
    confirmed: 'Confirmed',
    checked_in: 'Checked in',
    in_consultation: 'In consultation',
    completed: 'Completed',
    cancelled: 'Cancelled',
}

const BookingConfirmation = () => {
    const { state } = useLocation()
    const { user } = useAuth()

    const appointment = state?.appointment
    const doctor = state?.doctor

    // Reached directly (e.g. page refresh) — there is no booking in router state
    if (!appointment) {
        return (
            <div className='relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-base-200 px-6 pt-28 pb-20'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 left-1/2 -z-10 h-72 w-136 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl'
                />

                <div className='card mx-auto w-full max-w-md rounded-2xl border border-base-300/70 bg-base-100 p-8 text-center shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)] sm:p-10'>
                    <span className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary'>
                        <FaCalendarAlt />
                    </span>

                    <h1 className='mt-5 font-outfit text-2xl font-bold text-base-content'>
                        No booking to show
                    </h1>
                    <p className='mt-2 font-mulish text-sm leading-6 text-base-content/65'>
                        Your appointments are always saved and available in My
                        Appointments.
                    </p>

                    <div className='mt-7 flex flex-col gap-3 sm:flex-row'>
                        <Link
                            to='/my-appointments'
                            className='btn btn-primary flex-1 rounded-xl font-outfit shadow-md shadow-primary/20'
                        >
                            My Appointments
                        </Link>
                        <Link
                            to='/doctors'
                            className='btn btn-outline flex-1 rounded-xl font-outfit'
                        >
                            Find a doctor
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    const booking = {
        bookingId: `APT-${appointment.id}`,
        customer: user?.name,
        service: doctor
            ? `${doctor.name}${doctor.specialty ? ` · ${doctor.specialty}` : ''}`
            : `Doctor #${appointment.doctor_id}`,
        date: formatDate(appointment.appointment_date, {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        }),
        time: formatTimeRange(appointment.start_time, appointment.end_time),
        status: STATUS_LABELS[appointment.status] || appointment.status,
    }

    return (
        <div className='relative isolate min-h-screen overflow-hidden bg-base-200 px-6 pt-32 pb-24 sm:pt-36 lg:px-8'>
            <div
                aria-hidden='true'
                className='pointer-events-none absolute -top-24 left-1/2 -z-10 h-80 w-160 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl'
            />

            <div className='mx-auto max-w-2xl space-y-6'>
                <BookingSuccess />
                <BookingSummary booking={booking} />
            </div>
        </div>
    )
}

export default BookingConfirmation
