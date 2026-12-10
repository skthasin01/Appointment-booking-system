import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router'

import { PiCalendarDotsFill, PiCalendarPlusFill } from 'react-icons/pi'
import { cancelAppointment, getMyAppointments } from '../../api/appointments'
import { getDoctorReviews } from '../../api/reviews'
import AppointmentCard from '../../components/appointments/AppointmentCard'
import ErrorState from '../../components/common/ErrorState'
import { AppointmentCardsSkeleton } from '../../components/common/Skeletons'
import ReviewModal from '../../components/reviews/ReviewModal'
import useAuth from '../../hooks/useAuth'
import useDoctorLookup from '../../hooks/useDoctorLookup'
import { getErrorToast } from '../../utils/getErrorMessage'

const TABS = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'checked_in', label: 'Checked In' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
]

const EMPTY_MESSAGES = {
    upcoming: {
        title: 'No upcoming appointments',
        body: 'You have no upcoming visits scheduled right now. Browse our verified doctors to book one.',
    },
    checked_in: {
        title: 'No checked-in appointments',
        body: 'Appointments currently checked in or in consultation at the clinic will appear here.',
    },
    completed: {
        title: 'No completed appointments',
        body: 'Finished consultations will appear here along with prescriptions and review options.',
    },
    cancelled: {
        title: 'No cancelled appointments',
        body: "You don't have any cancelled appointments.",
    },
}

const categorize = (appointment) => {
    switch (appointment.status) {
        case 'cancelled':
            return 'cancelled'
        case 'completed':
            return 'completed'
        case 'checked_in':
        case 'in_consultation':
            return 'checked_in'
        case 'confirmed':
        default:
            return 'upcoming'
    }
}

const MyAppointments = () => {
    const { isPatient } = useAuth()
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [tab, setTab] = useState('upcoming')
    const [cancellingId, setCancellingId] = useState(null)
    const [reviewsByAppointment, setReviewsByAppointment] = useState({})
    const [reviewing, setReviewing] = useState(null)

    const loadAppointments = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const list = await getMyAppointments()
            setAppointments(list)

            // Load existing reviews for doctors of completed appointments
            const completed = list.filter((item) => item.status === 'completed')
            const completedIds = new Set(completed.map((item) => item.id))
            const uniqueDoctorIds = [
                ...new Set(completed.map((item) => item.doctor_id)),
            ]

            if (uniqueDoctorIds.length > 0) {
                const results = await Promise.allSettled(
                    uniqueDoctorIds.map((docId) => getDoctorReviews(docId)),
                )
                const mapped = {}
                results.forEach((res) => {
                    if (
                        res.status === 'fulfilled' &&
                        Array.isArray(res.value)
                    ) {
                        res.value.forEach((rev) => {
                            if (completedIds.has(rev.appointment_id)) {
                                mapped[rev.appointment_id] = rev
                            }
                        })
                    }
                })
                setReviewsByAppointment(mapped)
            } else {
                setReviewsByAppointment({})
            }
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        loadAppointments()
    }, [loadAppointments])

    const doctorIds = useMemo(
        () => appointments.map((item) => item.doctor_id),
        [appointments],
    )
    const {
        doctors,
        error: doctorLookupError,
        reload: reloadDoctorDetails,
    } = useDoctorLookup(doctorIds)

    const grouped = useMemo(() => {
        const groups = {
            upcoming: [],
            checked_in: [],
            completed: [],
            cancelled: [],
        }
        appointments.forEach((item) => groups[categorize(item)].push(item))
        // Upcoming: soonest first. API already returns newest first for the others.
        groups.upcoming.reverse()
        return groups
    }, [appointments])

    const handleCancel = async (appointment) => {
        setCancellingId(appointment.id)
        try {
            const updated = await cancelAppointment(appointment.id)
            setAppointments((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item)),
            )
            toast.success('Appointment cancelled')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the appointment',
                    'Could not cancel the appointment.',
                ),
            )
        } finally {
            setCancellingId(null)
        }
    }

    const handleReviewSaved = (savedReview) => {
        setReviewsByAppointment((prev) => ({
            ...prev,
            [savedReview.appointment_id]: savedReview,
        }))
        setReviewing(null)
    }

    const handleReviewDeleted = (appointmentId) => {
        setReviewsByAppointment((prev) => {
            const next = { ...prev }
            delete next[appointmentId]
            return next
        })
        setReviewing(null)
    }

    const visible = grouped[tab]
    const emptyState = EMPTY_MESSAGES[tab]

    return (
        <div className='min-h-screen bg-base-200'>
            {/* Tall Tinted Clinical Header Banner (clears fixed navbar cleanly) */}
            <section className='relative isolate overflow-hidden border-b border-base-300/70 bg-linear-to-br from-primary/15 via-primary/5 to-base-200 pt-32 pb-20 sm:pt-36 lg:pt-44 lg:pb-24'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 right-10 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 left-10 -z-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl'
                />

                <div className='mx-auto max-w-3xl px-6 text-center lg:px-8'>
                    <span className='badge badge-outline badge-primary bg-base-100/80 font-mulish text-xs font-semibold uppercase tracking-wider shadow-sm'>
                        Your bookings
                    </span>
                    <h1 className='mt-4 font-outfit text-4xl font-bold tracking-tight text-base-content sm:text-5xl'>
                        My appointments
                    </h1>
                    <p className='mx-auto mt-4 max-w-xl font-mulish text-base leading-7 text-base-content/70'>
                        Track upcoming visits, active check-ins, completed
                        consultations, and cancellations in one place.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className='relative z-10 mx-auto max-w-5xl px-6 pb-24 lg:px-8'>
                {loading ? (
                    <div className='mt-10'>
                        <AppointmentCardsSkeleton />
                    </div>
                ) : error ? (
                    <div className='mt-10'>
                        <ErrorState
                            error={error}
                            context='your appointments'
                            fallback='We could not load your booking history.'
                            onRetry={loadAppointments}
                        />
                    </div>
                ) : (
                    <>
                        {/* Floating Pill Tabs Bar */}
                        <div className='-mt-7 flex justify-center'>
                            <div
                                role='tablist'
                                className='inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-base-300/80 bg-base-100 p-1.5 shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.08)]'
                            >
                                {TABS.map((item) => {
                                    const active = tab === item.key
                                    return (
                                        <button
                                            key={item.key}
                                            type='button'
                                            role='tab'
                                            aria-selected={active}
                                            onClick={() => setTab(item.key)}
                                            className={`flex items-center gap-2 rounded-xl px-4 py-2 font-outfit text-sm font-semibold transition-all duration-200 ${
                                                active
                                                    ? 'bg-primary text-primary-content shadow-sm'
                                                    : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                                            }`}
                                        >
                                            <span>{item.label}</span>
                                            <span
                                                className={`rounded-full px-2 py-0.5 font-mulish text-xs font-bold ${
                                                    active
                                                        ? 'bg-white/20 text-primary-content'
                                                        : 'bg-base-200 text-base-content/60'
                                                }`}
                                            >
                                                {grouped[item.key].length}
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {doctorLookupError && (
                            <div className='mt-6'>
                                <ErrorState
                                    error={doctorLookupError}
                                    context='doctor details'
                                    fallback='Some doctor names may be missing from your appointments.'
                                    onRetry={reloadDoctorDetails}
                                    compact
                                />
                            </div>
                        )}

                        {visible.length === 0 ? (
                            <div className='card mt-10 rounded-2xl border border-base-300/70 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.11)]'>
                                <div className='card-body items-center gap-3 p-12 text-center'>
                                    <span className='flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary'>
                                        <PiCalendarDotsFill size={35} />
                                    </span>
                                    <h2 className='mt-1 font-outfit text-xl font-bold text-base-content'>
                                        {emptyState.title}
                                    </h2>
                                    <p className='max-w-md font-mulish text-sm text-base-content/60'>
                                        {emptyState.body}
                                    </p>
                                    {tab === 'upcoming' && isPatient && (
                                        <Link
                                            to='/doctors'
                                            className='btn btn-primary mt-3 rounded-xl px-6 font-outfit shadow-md shadow-primary/20'
                                        >
                                            <PiCalendarPlusFill size={20} />
                                            Book an appointment
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2'>
                                {visible.map((appointment) => (
                                    <AppointmentCard
                                        key={appointment.id}
                                        appointment={appointment}
                                        doctor={doctors[appointment.doctor_id]}
                                        onCancel={
                                            isPatient &&
                                            tab === 'upcoming' &&
                                            appointment.status === 'confirmed'
                                                ? handleCancel
                                                : undefined
                                        }
                                        cancelling={
                                            cancellingId === appointment.id
                                        }
                                        review={
                                            reviewsByAppointment[appointment.id]
                                        }
                                        onReview={
                                            isPatient &&
                                            appointment.status === 'completed'
                                                ? (appt, existing) =>
                                                      setReviewing({
                                                          appointment: appt,
                                                          review: existing,
                                                      })
                                                : undefined
                                        }
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </section>

            {/* Multi-Criteria Review Modal */}
            {reviewing && (
                <ReviewModal
                    appointment={reviewing.appointment}
                    doctor={doctors[reviewing.appointment.doctor_id]}
                    existingReview={reviewing.review}
                    onClose={() => setReviewing(null)}
                    onSaved={handleReviewSaved}
                    onDeleted={handleReviewDeleted}
                />
            )}
        </div>
    )
}

export default MyAppointments
