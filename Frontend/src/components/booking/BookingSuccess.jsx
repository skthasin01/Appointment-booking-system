// import { FaCheckCircle } from "react-icons/fa";

// const BookingSuccess = () => {
//   return (
//     <div className="card border border-base-300 bg-base-100 p-8 text-center shadow-sm">
//       <div className="mb-4 flex justify-center">
//         <FaCheckCircle className="text-6xl text-success" />
//       </div>

//       <h1 className="text-2xl font-bold text-base-content">
//         Booking Confirmed!
//       </h1>

//       <p className="mt-2 text-base-content/60">
//         Your appointment has been successfully booked.
//       </p>
//     </div>
//   );
// };

// export default BookingSuccess;

import { PiCheckCircleFill } from 'react-icons/pi'

const BookingSuccess = () => {
    return (
        <div className='card overflow-hidden rounded-2xl border border-success/25 bg-base-100 p-8 text-center shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)] sm:p-10'>
            <div className='mb-5 flex justify-center'>
                <span className='flex h-20 w-20 items-center justify-center rounded-full bg-success/15 ring-8 ring-success/5'>
                    <PiCheckCircleFill className='text-5xl text-success' />
                </span>
            </div>

            <span className='badge badge-soft badge-success mx-auto rounded-full px-3.5 py-2.5 font-mulish text-xs font-semibold uppercase tracking-wider'>
                Appointment scheduled
            </span>

            <h1 className='mt-3 font-outfit text-3xl font-bold tracking-tight text-base-content'>
                Booking Confirmed!
            </h1>

            <p className='mx-auto mt-2 max-w-md font-mulish text-sm leading-6 text-base-content/65'>
                Your appointment has been successfully booked. You can review or
                manage your visit anytime from My Appointments.
            </p>
        </div>
    )
}

export default BookingSuccess
