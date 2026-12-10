import { useState } from 'react'
import toast from 'react-hot-toast'

import { PiCalendarDots, PiClockFill, PiNotepadFill } from 'react-icons/pi'
import { STATUS_OPTIONS } from '../../utils/constants'
import { formatDate, formatTimeRange } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'
import AppointmentStatusBadge from './AppointmentStatusBadge'

const POST_START_STATUSES = ['checked_in', 'in_consultation', 'completed']

const hasAppointmentStarted = (appointment) => {
    if (!appointment?.appointment_date || !appointment?.start_time) return true
    const [year, month, day] = appointment.appointment_date
        .split('-')
        .map(Number)
    const [hours, minutes] = appointment.start_time.split(':').map(Number)
    if (
        !year ||
        !month ||
        !day ||
        Number.isNaN(hours) ||
        Number.isNaN(minutes)
    ) {
        return true
    }
    const startDateTime = new Date(year, month - 1, day, hours, minutes, 0)
    return startDateTime <= new Date()
}

const isStatusLocked = (appointment, optionValue) => {
    if (optionValue === appointment.status) return false
    if (
        !hasAppointmentStarted(appointment) &&
        POST_START_STATUSES.includes(optionValue)
    ) {
        return true
    }
    return false
}

/**
 * Admin table of appointments. Pass `onStatusChange(id, status)` to make the
 * status editable; otherwise a read-only badge is shown.
 */
const AppointmentTable = ({
    appointments,
    usersById,
    doctorsById,
    onStatusChange,
    onReschedule,
    onNotes,
    onCancel,
}) => {
    const [savingId, setSavingId] = useState(null)
    const hasActions = Boolean(onReschedule || onNotes || onCancel)

    const handleChange = async (appointment, status) => {
        if (status === appointment.status) return
        if (isStatusLocked(appointment, status)) {
            toast.error(
                'You cannot set this status before the scheduled appointment time.',
            )
            return
        }

        setSavingId(appointment.id)
        try {
            await onStatusChange(appointment.id, status)
            toast.success(`Appointment #${appointment.id} updated`)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the appointment status',
                    'Could not update the status.',
                ),
            )
        } finally {
            setSavingId(null)
        }
    }

    if (!appointments.length) {
        return (
            <div className='flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center font-mulish'>
                <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary'>
                    <PiCalendarDots />
                </span>
                <p className='font-outfit text-base font-bold text-base-content'>
                    No appointments found
                </p>
                <p className='text-xs text-base-content/55'>
                    Appointments matching your view will appear here.
                </p>
            </div>
        )
    }

    return (
        <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
            <table className='table font-mulish'>
                <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                    <tr>
                        <th className='py-3.5'>#</th>
                        <th className='py-3.5'>Patient</th>
                        <th className='py-3.5'>Doctor</th>
                        <th className='py-3.5'>Date &amp; time</th>
                        <th className='py-3.5'>Status</th>
                        {hasActions && (
                            <th className='py-3.5 text-right'>Actions</th>
                        )}
                    </tr>
                </thead>
                <tbody className='divide-y divide-base-300/60'>
                    {appointments.map((item) => {
                        const patient =
                            usersById?.[item.patient_id] || item.patient
                        const doctor =
                            doctorsById?.[item.doctor_id] || item.doctor
                        const isSaving = savingId === item.id

                        return (
                            <tr
                                key={item.id}
                                className='transition-colors hover:bg-primary/5'
                            >
                                <td className='font-outfit text-xs font-semibold text-base-content/50'>
                                    #{item.id}
                                </td>

                                <td>
                                    <p className='font-outfit text-sm font-semibold text-base-content'>
                                        {patient?.name ||
                                            `Patient #${item.patient_id}`}
                                    </p>
                                    {patient?.email && (
                                        <p className='text-xs text-base-content/55'>
                                            {patient.email}
                                        </p>
                                    )}
                                </td>

                                <td>
                                    <p className='font-outfit text-sm font-semibold text-base-content'>
                                        {doctor?.name ||
                                            `Doctor #${item.doctor_id}`}
                                    </p>
                                    {doctor?.specialty && (
                                        <span className='badge badge-soft badge-primary badge-xs mt-1 rounded-full font-medium'>
                                            {doctor.specialty}
                                        </span>
                                    )}
                                </td>

                                <td className='whitespace-nowrap'>
                                    <p className='inline-flex items-center gap-1.5 text-sm font-medium text-base-content'>
                                        <PiCalendarDots
                                            size={14}
                                            className='text-xs text-primary'
                                        />
                                        {formatDate(item.appointment_date)}
                                    </p>
                                    <p className='mt-0.5 flex items-center gap-1.5 text-xs text-base-content/55'>
                                        <PiClockFill
                                            size={14}
                                            className='text-[11px] text-base-content/40'
                                        />
                                        {formatTimeRange(
                                            item.start_time,
                                            item.end_time,
                                        )}
                                    </p>
                                </td>

                                <td>
                                    {onStatusChange ? (
                                        <div className='flex items-center gap-2'>
                                            <select
                                                aria-label={`Status for appointment ${item.id}`}
                                                value={item.status}
                                                disabled={isSaving}
                                                onChange={(event) =>
                                                    handleChange(
                                                        item,
                                                        event.target.value,
                                                    )
                                                }
                                                className='select select-sm w-40 rounded-xl border-base-300 bg-base-200 text-xs font-medium focus:border-primary focus:outline-none'
                                            >
                                                {STATUS_OPTIONS.map(
                                                    (option) => {
                                                        const locked =
                                                            isStatusLocked(
                                                                item,
                                                                option.value,
                                                            )
                                                        return (
                                                            <option
                                                                key={
                                                                    option.value
                                                                }
                                                                value={
                                                                    option.value
                                                                }
                                                                disabled={
                                                                    locked
                                                                }
                                                            >
                                                                {option.label}
                                                            </option>
                                                        )
                                                    },
                                                )}
                                            </select>
                                            {isSaving && (
                                                <span className='loading loading-spinner loading-xs text-primary' />
                                            )}
                                        </div>
                                    ) : (
                                        <AppointmentStatusBadge
                                            status={item.status}
                                        />
                                    )}
                                </td>

                                {hasActions && (
                                    <td>
                                        <div className='flex flex-wrap items-center justify-end gap-1.5 font-outfit'>
                                            {onNotes && (
                                                <button
                                                    type='button'
                                                    onClick={() =>
                                                        onNotes(item)
                                                    }
                                                    className='btn btn-ghost btn-xs rounded-lg text-base-content/75 hover:bg-base-200 hover:text-primary'
                                                >
                                                    <PiNotepadFill
                                                        size={14}
                                                        className='text-[11px]'
                                                    />
                                                    Notes
                                                </button>
                                            )}
                                            {onReschedule &&
                                                item.status === 'confirmed' && (
                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            onReschedule(item)
                                                        }
                                                        className='btn btn-ghost btn-xs rounded-lg text-primary hover:bg-primary/10'
                                                    >
                                                        Reschedule
                                                    </button>
                                                )}
                                            {onCancel &&
                                                item.status !== 'cancelled' &&
                                                item.status !== 'completed' && (
                                                    <button
                                                        type='button'
                                                        onClick={() =>
                                                            onCancel(item)
                                                        }
                                                        className='btn btn-ghost btn-xs rounded-lg text-error hover:bg-error/10'
                                                    >
                                                        Cancel
                                                    </button>
                                                )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default AppointmentTable
