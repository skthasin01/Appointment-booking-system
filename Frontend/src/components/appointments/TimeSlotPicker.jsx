// import { FaRegClock } from 'react-icons/fa';

// import ErrorState from '../common/ErrorState';
// import { Bar, Frame } from '../common/Skeletons';
// import { formatTime } from '../../utils/formatDate';

// const slotKey = (slot) => `${slot.start_time}-${slot.end_time}`;

// const TimeSlotPicker = ({ slots, loading, error, selected, onSelect, onRetry }) => {
//   if (loading) {
//     return (
//       <Frame
//         label="Loading time slots"
//         className="grid grid-cols-3 gap-2 sm:grid-cols-4"
//       >
//         {Array.from({ length: 8 }).map((_, index) => (
//           <Bar key={index} className="h-11 rounded-lg" />
//         ))}
//       </Frame>
//     );
//   }

//   if (error) {
//     return (
//       <ErrorState
//         error={error}
//         context="available time slots"
//         fallback="We could not check this doctor's availability."
//         onRetry={onRetry}
//         compact
//       />
//     );
//   }

//   if (!slots?.length) {
//     return (
//       <div className="flex items-center gap-3 rounded-xl bg-base-200 p-4 text-sm text-base-content/60">
//         <FaRegClock />
//         No free slots on this day. Please pick another date.
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
//       {slots.map((slot) => {
//         const isSelected = selected && slotKey(selected) === slotKey(slot);
//         return (
//           <button
//             key={slotKey(slot)}
//             type="button"
//             onClick={() => onSelect(slot)}
//             aria-pressed={Boolean(isSelected)}
//             className={`btn btn-sm h-11 ${
//               isSelected ? 'btn-primary' : 'btn-outline border-base-300 font-medium'
//             }`}
//           >
//             {formatTime(slot.start_time)}
//           </button>
//         );
//       })}
//     </div>
//   );
// };

// export default TimeSlotPicker;

import { FaRegClock } from 'react-icons/fa'

import { PiClockDuotone } from 'react-icons/pi'
import { formatTime } from '../../utils/formatDate'
import ErrorState from '../common/ErrorState'
import { Bar, Frame } from '../common/Skeletons'

const slotKey = (slot) => `${slot.start_time}-${slot.end_time}`

const TimeSlotPicker = ({
    slots,
    loading,
    error,
    selected,
    onSelect,
    onRetry,
}) => {
    if (loading) {
        return (
            <Frame
                label='Loading time slots'
                className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4'
            >
                {Array.from({ length: 8 }).map((_, index) => (
                    <Bar key={index} className='h-11 rounded-xl' />
                ))}
            </Frame>
        )
    }

    if (error) {
        return (
            <ErrorState
                error={error}
                context='available time slots'
                fallback="We could not check this doctor's availability."
                onRetry={onRetry}
                compact
            />
        )
    }

    if (!slots?.length) {
        return (
            <div className='flex items-center gap-3 rounded-2xl border border-base-300/70 bg-base-200/75 p-4 font-mulish text-sm text-base-content/65'>
                <span className='flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary'>
                    <FaRegClock />
                </span>
                <span>
                    No free slots on this day. Please pick another date.
                </span>
            </div>
        )
    }

    return (
        <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4'>
            {slots.map((slot) => {
                const isSelected =
                    selected && slotKey(selected) === slotKey(slot)
                return (
                    <button
                        key={slotKey(slot)}
                        type='button'
                        onClick={() => onSelect(slot)}
                        aria-pressed={Boolean(isSelected)}
                        className={`flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 font-outfit text-sm font-semibold transition-all duration-200 ${
                            isSelected
                                ? 'border-primary bg-primary text-primary-content shadow-md shadow-primary/25'
                                : 'border-base-300/80 bg-base-100 text-base-content hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/5 hover:text-primary'
                        }`}
                    >
                        <PiClockDuotone
                            size={16}
                            className={`text-xs ${
                                isSelected
                                    ? 'text-primary-content/90'
                                    : 'text-primary/70'
                            }`}
                        />
                        {formatTime(slot.start_time)}
                    </button>
                )
            })}
        </div>
    )
}

export default TimeSlotPicker
