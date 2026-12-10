import { useState } from 'react'
import { FaEdit, FaStar, FaTimesCircle } from 'react-icons/fa'
import { Link } from 'react-router'

import {
    PiCalendarDotsFill,
    PiClockFill,
    PiNotepadLight,
    PiPillDuotone,
} from 'react-icons/pi'
import { formatDate, formatTimeRange } from '../../utils/formatDate'
import DoctorAvatar from '../doctors/DoctorAvatar'
import AppointmentStatusBadge from './AppointmentStatusBadge'

/**
 * `doctor` may be undefined while it is still loading (or if it was deleted).
 * Pass `onCancel` to show a cancel action (with an inline confirmation step).
 * Pass `onReview` (and optional `review`) on completed appointments to let patients rate their visit.
 */
const AppointmentCard = ({
    appointment,
    doctor,
    onCancel,
    cancelling,
    review,
    onReview,
}) => {
    const [confirming, setConfirming] = useState(false)
    const doctorName =
        doctor?.name ||
        appointment.doctor?.name ||
        `Doctor #${appointment.doctor_id}`
    const doctorSpecialty =
        doctor?.specialty || appointment.doctor?.specialty || 'Appointment'
    const doctorImage = doctor?.image_url || appointment.doctor?.image_url

    const hasNotes = Boolean(appointment.notes?.trim())
    const hasPrescription = Boolean(appointment.prescription_notes?.trim())

    return (
        <article className='group card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_8px_60px_0_rgba(32,168,111,0.12),0_12px_90px_0_rgba(32,168,111,0.08)]'>
            <div className='card-body flex flex-col gap-4 p-5 sm:p-6'>
                {/* Header: Doctor Avatar + Name + Status */}
                <div className='flex items-start justify-between gap-3'>
                    <div className='flex min-w-0 items-center gap-3.5'>
                        <DoctorAvatar
                            name={doctorName}
                            imageUrl={doctorImage}
                            size='sm'
                        />
                        <div className='min-w-0'>
                            <Link
                                to={`/doctors/${appointment.doctor_id}`}
                                className='block truncate font-outfit text-base font-bold text-base-content transition-colors group-hover:text-primary'
                            >
                                {doctorName}
                            </Link>
                            <p className='mt-0.5 truncate font-mulish text-xs text-base-content/60'>
                                <span className='font-semibold text-primary'>
                                    {doctorSpecialty}
                                </span>{' '}
                                · Booking #{appointment.id}
                            </p>
                        </div>
                    </div>

                    <AppointmentStatusBadge status={appointment.status} />
                </div>

                {/* Date & Time Strip */}
                <div className='flex flex-wrap items-center justify-between gap-3 rounded-xl bg-base-200/75 px-4 py-3 font-mulish text-sm text-base-content/80'>
                    <span className='inline-flex items-center gap-2 font-medium'>
                        <PiCalendarDotsFill
                            size={16}
                            className='text-primary'
                        />
                        {formatDate(appointment.appointment_date)}
                    </span>
                    <span className='inline-flex items-center gap-2 font-semibold text-base-content'>
                        <PiClockFill size={16} className='text-primary' />
                        {formatTimeRange(
                            appointment.start_time,
                            appointment.end_time,
                        )}
                    </span>
                </div>

                {/* Patient Notes & Prescription Notes */}
                {(hasNotes || hasPrescription) && (
                    <div
                        className={`grid gap-3 font-mulish ${
                            hasNotes && hasPrescription
                                ? 'sm:grid-cols-2'
                                : 'grid-cols-1'
                        }`}
                    >
                        {hasNotes && (
                            <div className='rounded-xl border border-base-300/60 bg-base-200/60 p-4'>
                                <p className='flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-base-content/55'>
                                    <PiNotepadLight
                                        size={16}
                                        className='text-primary/80'
                                    />
                                    Your notes
                                </p>
                                <p className='mt-2 whitespace-pre-line text-sm leading-relaxed text-base-content/75'>
                                    {appointment.notes}
                                </p>
                            </div>
                        )}

                        {hasPrescription && (
                            <div className='rounded-xl border border-success/30 bg-success/10 p-4'>
                                <p className='flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-success'>
                                    <PiPillDuotone size={16} />
                                    Prescription
                                </p>
                                <p className='mt-2 whitespace-pre-line text-sm leading-relaxed text-base-content/85'>
                                    {appointment.prescription_notes}
                                </p>
                            </div>
                        )}
                    </div>
                )}

                {/* Submitted Review Preview */}
                {review && (
                    <div className='rounded-xl border border-warning/25 bg-warning/5 p-3.5 font-mulish'>
                        <div className='flex items-center justify-between gap-2'>
                            <span className='inline-flex items-center gap-1.5 font-outfit text-xs font-bold text-base-content'>
                                <FaStar className='text-warning' />
                                Your rating:{' '}
                                {Number(review.rating ?? 0).toFixed(1)} / 5
                            </span>
                            {onReview && (
                                <button
                                    type='button'
                                    onClick={() =>
                                        onReview(appointment, review)
                                    }
                                    className='btn btn-ghost btn-xs rounded-lg font-outfit text-primary hover:bg-primary/10'
                                >
                                    <FaEdit className='text-[11px]' />
                                    Edit review
                                </button>
                            )}
                        </div>
                        {review.comment && (
                            <p className='mt-1.5 line-clamp-2 text-xs leading-relaxed text-base-content/70'>
                                &ldquo;{review.comment}&rdquo;
                            </p>
                        )}
                    </div>
                )}

                {/* Inline Cancel Action */}
                {onCancel && (
                    <div className='mt-auto flex flex-wrap items-center justify-end gap-2 border-t border-base-300/70 pt-4 font-mulish'>
                        {confirming ? (
                            <>
                                <span className='mr-auto text-xs font-semibold text-base-content/70'>
                                    Cancel this appointment?
                                </span>
                                <button
                                    type='button'
                                    onClick={() => setConfirming(false)}
                                    disabled={cancelling}
                                    className='btn btn-ghost btn-sm rounded-xl font-outfit'
                                >
                                    Keep
                                </button>
                                <button
                                    type='button'
                                    onClick={() => onCancel(appointment)}
                                    disabled={cancelling}
                                    className='btn btn-error btn-sm rounded-xl font-outfit'
                                >
                                    {cancelling ? (
                                        <span className='loading loading-spinner loading-xs' />
                                    ) : (
                                        'Yes, cancel'
                                    )}
                                </button>
                            </>
                        ) : (
                            <button
                                type='button'
                                onClick={() => setConfirming(true)}
                                className='btn btn-ghost btn-sm rounded-xl font-outfit text-error hover:bg-error/10'
                            >
                                <FaTimesCircle className='text-xs' />
                                Cancel appointment
                            </button>
                        )}
                    </div>
                )}

                {/* Leave Review Action (for completed appointments without a review yet) */}
                {onReview && !review && (
                    <div className='mt-auto flex items-center justify-between gap-3 border-t border-base-300/70 pt-4 font-mulish'>
                        <span className='text-xs text-base-content/60'>
                            How was your visit?
                        </span>
                        <button
                            type='button'
                            onClick={() => onReview(appointment, null)}
                            className='btn btn-primary btn-sm rounded-xl font-outfit shadow-sm shadow-primary/20'
                        >
                            <FaStar className='text-xs' />
                            Leave a review
                        </button>
                    </div>
                )}
            </div>
        </article>
    )
}

export default AppointmentCard
