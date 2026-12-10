import { PiClockDuotone } from 'react-icons/pi'
import { formatTime } from '../../utils/formatDate'
import ErrorState from '../common/ErrorState'
import { Bar, Frame } from '../common/Skeletons'

const slotKey = (slot) => `${slot.start_time}-${slot.end_time}`

const isPastSlot = (date, startTime) => {
    if (!date || !startTime) return false
    const [year, month, day] = date.split('-').map(Number)
    const [hours, minutes] = startTime.split(':').map(Number)
    if (
        !year ||
        !month ||
        !day ||
        Number.isNaN(hours) ||
        Number.isNaN(minutes)
    ) {
        return false
    }
    const slotDateTime = new Date(year, month - 1, day, hours, minutes, 0)
    return slotDateTime <= new Date()
}

const TimeSlotPicker = ({
    date,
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
                    <PiClockDuotone size={20} />
                </span>
                <span>
                    No free slots on this day. Please pick another date.
                </span>
            </div>
        )
    }

    const allPassed = slots.every((slot) => isPastSlot(date, slot.start_time))

    return (
        <div className='space-y-3'>
            {allPassed && (
                <div className='flex items-center gap-3 rounded-2xl border border-warning/30 bg-warning/10 p-3.5 font-mulish text-xs text-base-content/75'>
                    <PiClockDuotone
                        size={18}
                        className='flex-none text-warning'
                    />
                    <span>
                        All time slots for today have already passed. Please
                        choose another date.
                    </span>
                </div>
            )}

            <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4'>
                {slots.map((slot) => {
                    const isPast = isPastSlot(date, slot.start_time)
                    const isSelected =
                        !isPast &&
                        selected &&
                        slotKey(selected) === slotKey(slot)

                    return (
                        <button
                            key={slotKey(slot)}
                            type='button'
                            disabled={isPast}
                            title={
                                isPast
                                    ? 'This time slot has already passed'
                                    : undefined
                            }
                            onClick={() => {
                                if (!isPast) onSelect(slot)
                            }}
                            aria-pressed={Boolean(isSelected)}
                            className={`flex h-11 items-center justify-center gap-1.5 rounded-xl border px-3 font-outfit text-sm font-semibold transition-all duration-200 ${
                                isPast
                                    ? 'cursor-not-allowed border-base-300/50 bg-base-200/70 text-base-content/35 line-through'
                                    : isSelected
                                      ? 'cursor-pointer border-primary bg-primary text-primary-content shadow-md shadow-primary/25'
                                      : 'cursor-pointer border-base-300/80 bg-base-100 text-base-content hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/5 hover:text-primary'
                            }`}
                        >
                            <PiClockDuotone
                                size={16}
                                className={`text-xs ${
                                    isPast
                                        ? 'text-base-content/25'
                                        : isSelected
                                          ? 'text-primary-content/90'
                                          : 'text-primary/70'
                                }`}
                            />
                            {formatTime(slot.start_time)}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default TimeSlotPicker
