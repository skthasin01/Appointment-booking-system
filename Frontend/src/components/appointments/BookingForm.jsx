// import { FaCalendarAlt, FaClock, FaMoneyBillWave } from 'react-icons/fa';

// import SubmitButton from '../form/SubmitButton';
// import TextArea from '../form/TextArea';
// import { formatDate, formatTimeRange } from '../../utils/formatDate';

// const BookingForm = ({ doctor, date, slot, notes, onNotesChange, onSubmit, submitting }) => {
//   const ready = Boolean(date && slot);

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     if (ready) onSubmit();
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-5">
//       <TextArea
//         label="Notes for the doctor"
//         optional
//         rows={3}
//         maxLength={500}
//         value={notes}
//         onChange={(event) => onNotesChange(event.target.value)}
//         placeholder="Briefly describe your symptoms or reason for visit"
//       />

//       <ul className="space-y-3 rounded-xl bg-base-200 p-4 text-sm">
//         <li className="flex items-center justify-between gap-3">
//           <span className="inline-flex items-center gap-2 text-base-content/60">
//             <FaCalendarAlt className="text-primary" /> Date
//           </span>
//           <span className="font-medium text-base-content">
//             {date ? formatDate(date) : '—'}
//           </span>
//         </li>
//         <li className="flex items-center justify-between gap-3">
//           <span className="inline-flex items-center gap-2 text-base-content/60">
//             <FaClock className="text-primary" /> Time
//           </span>
//           <span className="font-medium text-base-content">
//             {slot ? formatTimeRange(slot.start_time, slot.end_time) : '—'}
//           </span>
//         </li>
//         <li className="flex items-center justify-between gap-3">
//           <span className="inline-flex items-center gap-2 text-base-content/60">
//             <FaMoneyBillWave className="text-primary" /> Fee
//           </span>
//           <span className="font-medium text-base-content">
//             ৳{doctor?.consultation_fee ?? 0}
//           </span>
//         </li>
//       </ul>

//       <SubmitButton loading={submitting} disabled={!ready || submitting} className="w-full">
//         Confirm booking
//       </SubmitButton>
//       {!ready && (
//         <p className="text-center text-xs text-base-content/50">
//           Choose a date and time slot to continue.
//         </p>
//       )}
//     </form>
//   );
// };

// export default BookingForm;

import {
    PiCalendarCheckFill,
    PiCalendarDotsFill,
    PiClockFill,
    PiMoneyWavyFill,
} from 'react-icons/pi'
import { formatDate, formatTimeRange } from '../../utils/formatDate'

const BookingForm = ({
    doctor,
    date,
    slot,
    notes,
    onNotesChange,
    onSubmit,
    submitting,
}) => {
    const ready = Boolean(date && slot)

    const handleSubmit = (event) => {
        event.preventDefault()
        if (ready) onSubmit()
    }

    return (
        <form onSubmit={handleSubmit} className='space-y-5 font-mulish'>
            {/* Notes Fieldset */}
            <div>
                <fieldset className='fieldset rounded-xl border border-base-content/25 px-4 pt-0.5 pb-3 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Notes for the doctor{' '}
                        <span className='font-normal text-base-content/45'>
                            (optional)
                        </span>
                    </legend>
                    <textarea
                        rows={3}
                        maxLength={500}
                        value={notes}
                        onChange={(event) => onNotesChange(event.target.value)}
                        placeholder='Briefly describe your symptoms or reason for visit...'
                        className='w-full resize-none bg-transparent text-sm leading-6 text-base-content outline-none placeholder:text-base-content/40'
                    />
                </fieldset>
                <p className='mt-1 text-right text-[11px] text-base-content/45'>
                    {(notes || '').length}/500
                </p>
            </div>

            {/* Booking Summary Box */}
            <div className='rounded-2xl border border-base-300/70 bg-base-200/75 p-4'>
                <p className='mb-3 text-[11px] font-semibold uppercase tracking-wider text-primary'>
                    Booking summary
                </p>

                <ul className='space-y-3 text-sm'>
                    <li className='flex items-center justify-between gap-3'>
                        <span className='inline-flex items-center gap-2 text-base-content/65'>
                            <PiCalendarDotsFill
                                size={16}
                                className='text-primary'
                            />{' '}
                            Date
                        </span>
                        <span className='font-outfit font-semibold text-base-content'>
                            {date ? formatDate(date) : '—'}
                        </span>
                    </li>

                    <li className='flex items-center justify-between gap-3'>
                        <span className='inline-flex items-center gap-2 text-base-content/65'>
                            <PiClockFill size={16} className='text-primary' />{' '}
                            Time
                        </span>
                        <span className='font-outfit font-semibold text-base-content'>
                            {slot
                                ? formatTimeRange(
                                      slot.start_time,
                                      slot.end_time,
                                  )
                                : '—'}
                        </span>
                    </li>

                    <li className='flex items-center justify-between gap-3 border-t border-base-300/70 pt-3'>
                        <span className='inline-flex items-center gap-2 font-medium text-base-content/75'>
                            <PiMoneyWavyFill
                                size={16}
                                className='text-primary'
                            />{' '}
                            Consultation fee
                        </span>
                        <span className='font-outfit text-lg font-bold text-primary'>
                            ৳{doctor?.consultation_fee ?? 0}
                        </span>
                    </li>
                </ul>
            </div>

            {/* Confirm Button */}
            <div className='space-y-2 pt-1'>
                <button
                    type='submit'
                    disabled={!ready || submitting}
                    className='btn btn-primary h-12 w-full rounded-xl font-outfit text-base font-semibold shadow-md shadow-primary/20'
                >
                    {submitting ? (
                        <span className='loading loading-spinner loading-sm' />
                    ) : (
                        <>
                            <PiCalendarCheckFill size={22} />
                            Confirm booking
                        </>
                    )}
                </button>

                {!ready && (
                    <p className='text-center text-xs text-base-content/55'>
                        Choose a date and time slot to continue.
                    </p>
                )}
            </div>
        </form>
    )
}

export default BookingForm
