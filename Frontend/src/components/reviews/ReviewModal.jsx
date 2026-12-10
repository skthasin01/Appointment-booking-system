import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { FaStar, FaTrash } from 'react-icons/fa'

import { createReview, deleteReview, updateReview } from '../../api/reviews'
import { formatDate, formatTimeRange } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'
import ModalShell from '../admin/ModalShell'
import SubmitButton from '../form/SubmitButton'

const CRITERIA = [
    {
        key: 'communication',
        label: 'Communication',
        hint: 'Clarity of explanations and listening',
    },
    {
        key: 'behavior',
        label: 'Behavior',
        hint: 'Empathy, politeness, and bedside manner',
    },
    {
        key: 'punctuality',
        label: 'Punctuality',
        hint: 'Wait time and schedule adherence',
    },
    {
        key: 'treatment_effectiveness',
        label: 'Treatment Effectiveness',
        hint: 'Confidence in diagnosis and care plan',
    },
]

const StarRow = ({ label, hint, value, onChange, disabled }) => (
    <div className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-base-300/70 bg-base-200/40 px-4 py-3'>
        <div>
            <p className='font-outfit text-sm font-semibold text-base-content'>
                {label}
            </p>
            <p className='text-xs text-base-content/55'>{hint}</p>
        </div>

        <div
            className='flex items-center gap-1'
            role='radiogroup'
            aria-label={label}
        >
            {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= value
                return (
                    <button
                        key={star}
                        type='button'
                        disabled={disabled}
                        onClick={() => onChange(star)}
                        aria-label={`${star} star${star === 1 ? '' : 's'}`}
                        aria-checked={star === value}
                        role='radio'
                        className='rounded-lg p-1 transition-transform hover:scale-110 disabled:pointer-events-none'
                    >
                        <FaStar
                            className={`text-lg transition-colors ${
                                active
                                    ? 'text-warning'
                                    : 'text-base-content/20 hover:text-warning/60'
                            }`}
                        />
                    </button>
                )
            })}
            <span className='ml-1.5 w-6 text-right font-outfit text-xs font-bold text-base-content/70'>
                {value}/5
            </span>
        </div>
    </div>
)

export default function ReviewModal({
    appointment,
    doctor,
    existingReview = null,
    onClose,
    onSaved,
    onDeleted,
}) {
    const isEditing = Boolean(existingReview)

    const [ratings, setRatings] = useState(() => ({
        communication: existingReview?.communication ?? 5,
        behavior: existingReview?.behavior ?? 5,
        punctuality: existingReview?.punctuality ?? 5,
        treatment_effectiveness: existingReview?.treatment_effectiveness ?? 5,
    }))
    const [comment, setComment] = useState(existingReview?.comment ?? '')
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)

    const average = useMemo(() => {
        const sum =
            ratings.communication +
            ratings.behavior +
            ratings.punctuality +
            ratings.treatment_effectiveness
        return (sum / 4).toFixed(1)
    }, [ratings])

    const doctorName =
        doctor?.name ||
        appointment.doctor?.name ||
        `Doctor #${appointment.doctor_id}`

    const handleSubmit = async (event) => {
        event.preventDefault()
        setSaving(true)
        try {
            const payload = {
                ...ratings,
                comment: comment.trim() || null,
            }

            const saved = isEditing
                ? await updateReview(existingReview.id, payload)
                : await createReview({
                      appointment_id: appointment.id,
                      ...payload,
                  })

            toast.success(
                isEditing ? 'Review updated' : 'Thank you for your review!',
            )
            onSaved(saved)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'your review',
                    isEditing
                        ? 'Could not update your review.'
                        : 'Could not submit your review.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async () => {
        if (!existingReview) return
        setDeleting(true)
        try {
            await deleteReview(existingReview.id)
            toast.success('Review deleted')
            onDeleted?.(appointment.id)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'your review',
                    'Could not delete your review.',
                ),
            )
        } finally {
            setDeleting(false)
        }
    }

    const busy = saving || deleting

    return (
        <ModalShell
            title={isEditing ? 'Edit your review' : 'Rate your visit'}
            eyebrow={`Booking #${appointment.id}`}
            onClose={busy ? () => {} : onClose}
            size='lg'
        >
            <form onSubmit={handleSubmit} className='space-y-5 font-mulish'>
                {/* Visit Summary & Live Average */}
                <div className='flex flex-wrap items-center justify-between gap-3 rounded-xl border border-base-300 bg-base-200/50 px-4 py-3'>
                    <div>
                        <p className='font-outfit text-sm font-bold text-base-content'>
                            {doctorName}
                        </p>
                        <p className='text-xs text-base-content/60'>
                            {formatDate(appointment.appointment_date)} ·{' '}
                            {formatTimeRange(
                                appointment.start_time,
                                appointment.end_time,
                            )}
                        </p>
                    </div>
                    <div className='flex items-center gap-1.5 rounded-xl border border-warning/30 bg-warning/10 px-3 py-1.5 font-outfit text-sm font-bold text-base-content'>
                        <FaStar className='text-warning' />
                        <span>{average}</span>
                        <span className='text-xs font-normal text-base-content/55'>
                            / 5.0
                        </span>
                    </div>
                </div>

                {/* 4 Criteria Star Pickers */}
                <div className='space-y-2.5'>
                    {CRITERIA.map((item) => (
                        <StarRow
                            key={item.key}
                            label={item.label}
                            hint={item.hint}
                            value={ratings[item.key]}
                            disabled={busy}
                            onChange={(val) =>
                                setRatings((prev) => ({
                                    ...prev,
                                    [item.key]: val,
                                }))
                            }
                        />
                    ))}
                </div>

                {/* Comment Fieldset */}
                <fieldset className='fieldset rounded-xl border border-base-content/25 bg-base-100 px-3.5 pb-2 pt-0 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1 text-xs font-semibold text-base-content/70'>
                        Comment{' '}
                        <span className='font-normal text-base-content/45'>
                            (optional)
                        </span>
                    </legend>
                    <textarea
                        rows={3}
                        value={comment}
                        disabled={busy}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder='Share how your consultation went to help other patients…'
                        className='w-full resize-y bg-transparent py-1.5 text-sm text-base-content outline-none placeholder:text-base-content/35'
                    />
                </fieldset>

                {/* Actions */}
                <div className='modal-action mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-base-300 pt-4'>
                    {isEditing ? (
                        <button
                            type='button'
                            onClick={handleDelete}
                            disabled={busy}
                            className='btn btn-ghost btn-sm rounded-xl font-outfit text-error hover:bg-error/10'
                        >
                            {deleting ? (
                                <span className='loading loading-spinner loading-xs' />
                            ) : (
                                <FaTrash className='text-xs' />
                            )}
                            Delete review
                        </button>
                    ) : (
                        <span />
                    )}

                    <div className='flex items-center gap-2'>
                        <button
                            type='button'
                            onClick={onClose}
                            disabled={busy}
                            className='btn btn-ghost rounded-xl font-outfit text-base-content/75'
                        >
                            Cancel
                        </button>
                        <SubmitButton
                            loading={saving}
                            disabled={busy}
                            className='rounded-xl font-outfit'
                        >
                            {isEditing ? 'Update review' : 'Submit review'}
                        </SubmitButton>
                    </div>
                </div>
            </form>
        </ModalShell>
    )
}
