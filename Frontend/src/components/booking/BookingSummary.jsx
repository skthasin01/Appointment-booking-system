import { FaCheckCircle } from 'react-icons/fa'
import {
    PiCalendarDotsFill,
    PiClipboardTextDuotone,
    PiClockFill,
    PiStethoscopeDuotone,
    PiUserFill,
} from 'react-icons/pi'
import { Link } from 'react-router'

const BookingSummary = ({ booking }) => {
    const details = [
        {
            icon: PiClipboardTextDuotone,
            label: 'Booking ID',
            value: booking.bookingId,
        },
        {
            icon: PiUserFill,
            label: 'Patient',
            value: booking.customer,
        },
        {
            icon: PiStethoscopeDuotone,
            label: 'Doctor',
            value: booking.service,
        },
        {
            icon: PiCalendarDotsFill,
            label: 'Appointment Date',
            value: booking.date,
        },
        {
            icon: PiClockFill,
            label: 'Appointment Time',
            value: booking.time,
        },
    ].filter((item) => item.value)

    return (
        <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-6 shadow-[0_8px_60px_0_rgba(32,168,111,0.11),0_12px_90px_0_rgba(32,168,111,0.08)] md:p-8'>
            <div className='mb-6 flex items-center justify-between gap-3 border-b border-base-300/70 pb-4'>
                <h2 className='font-outfit text-xl font-bold text-base-content'>
                    Booking Summary
                </h2>
                <span className='badge badge-soft badge-success gap-1.5 rounded-full px-3 py-2.5 font-mulish text-xs font-semibold'>
                    <FaCheckCircle className='text-[11px]' />
                    {booking.status}
                </span>
            </div>

            <div className='space-y-3 font-mulish'>
                {details.map((item) => (
                    <div
                        key={item.label}
                        className='flex items-center gap-4 rounded-xl bg-base-200/70 px-4 py-3'
                    >
                        <span className='flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary'>
                            <item.icon size={18} />
                        </span>

                        <div className='min-w-0'>
                            <p className='text-[11px] font-semibold uppercase tracking-wider text-base-content/50'>
                                {item.label}
                            </p>
                            <p className='truncate font-outfit text-sm font-semibold text-base-content sm:text-base'>
                                {item.value}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
                <Link
                    to='/my-appointments'
                    className='btn btn-primary h-11 flex-1 rounded-xl font-outfit text-sm font-semibold shadow-md shadow-primary/20'
                >
                    View My Bookings
                </Link>

                <Link
                    to='/'
                    className='btn btn-outline h-11 flex-1 rounded-xl border-base-300 font-outfit text-sm'
                >
                    Back to Home
                </Link>
            </div>
        </div>
    )
}

export default BookingSummary
