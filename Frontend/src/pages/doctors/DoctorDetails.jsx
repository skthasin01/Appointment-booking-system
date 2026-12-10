import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'

import {
    PiArrowLeftDuotone,
    PiCalendarCheckDuotone,
    PiClockFill,
    PiEnvelopeFill,
    PiFirstAidKitFill,
    PiMapPinFill,
    PiPhoneFill,
    PiShieldPlusFill,
    PiStarFill,
} from 'react-icons/pi'
import { getDoctor } from '../../api/doctors'
import { getDoctorReviews } from '../../api/reviews'
import ErrorState from '../../components/common/ErrorState'
import { ProfileSkeleton } from '../../components/common/Skeletons'
import DoctorAvatar from '../../components/doctors/DoctorAvatar'
import useAuth from '../../hooks/useAuth'
import {
    DAY_ORDER,
    formatDate,
    formatDayOfWeek,
    formatTimeRange,
} from '../../utils/formatDate'

const CRITERIA = [
    { key: 'communication', label: 'Communication' },
    { key: 'behavior', label: 'Behavior' },
    { key: 'punctuality', label: 'Punctuality' },
    { key: 'treatment_effectiveness', label: 'Treatment' },
]

const initialsOf = (name = '') =>
    name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'P'

const DoctorDetails = () => {
    const { id } = useParams()
    const { isAuthenticated, isPatient } = useAuth()

    const [doctor, setDoctor] = useState(null)
    const [reviews, setReviews] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [notFound, setNotFound] = useState(false)

    const loadDoctor = useCallback(async () => {
        setLoading(true)
        setError(null)
        setNotFound(false)
        try {
            const [profile, doctorReviews] = await Promise.all([
                getDoctor(id),
                getDoctorReviews(id).catch(() => []),
            ])
            setDoctor(profile)
            setReviews(Array.isArray(doctorReviews) ? doctorReviews : [])
        } catch (err) {
            if (err.response?.status === 404) {
                setNotFound(true)
            } else {
                setError(err)
            }
        } finally {
            setLoading(false)
        }
    }, [id])

    useEffect(() => {
        loadDoctor()
    }, [loadDoctor])

    const criteriaAverages = useMemo(() => {
        if (reviews.length === 0) return null
        return CRITERIA.map((item) => {
            const total = reviews.reduce(
                (sum, rev) => sum + Number(rev[item.key] ?? 0),
                0,
            )
            return {
                ...item,
                avg: total / reviews.length,
            }
        })
    }, [reviews])

    if (loading) {
        return (
            <div className='min-h-screen bg-base-200 pt-28 pb-20'>
                <ProfileSkeleton />
            </div>
        )
    }

    if (notFound || error) {
        return (
            <div className='min-h-screen bg-base-200 pt-32 pb-20'>
                <section className='mx-auto max-w-3xl px-6'>
                    <ErrorState
                        error={error}
                        context='this doctor profile'
                        fallback="We could not load the doctor's details."
                        title={notFound ? 'Doctor not found' : undefined}
                        description={
                            notFound
                                ? 'This doctor profile does not exist or was removed. Browse the doctor list to find another specialist.'
                                : undefined
                        }
                        onRetry={notFound ? undefined : loadDoctor}
                    >
                        <Link
                            to='/doctors'
                            className='btn btn-primary btn-sm mt-3 rounded-xl font-outfit'
                        >
                            Browse doctors
                        </Link>
                    </ErrorState>
                </section>
            </div>
        )
    }

    const schedules = [...(doctor.schedules || [])]
        .filter((item) => item.is_active)
        .sort(
            (a, b) =>
                DAY_ORDER.indexOf(a.day_of_week) -
                    DAY_ORDER.indexOf(b.day_of_week) ||
                a.start_time.localeCompare(b.start_time),
        )

    const canBook = doctor.is_available && schedules.length > 0
    const blockedForRole = isAuthenticated && !isPatient

    return (
        <div className='min-h-screen bg-base-200'>
            {/* Tinted Clinical Top Banner (clears fixed navbar cleanly) */}
            <section className='relative isolate overflow-hidden border-b border-base-300/70 bg-linear-to-br from-primary/15 via-primary/5 to-base-200 pt-32 pb-24 sm:pt-36 lg:pt-40 lg:pb-28'>
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -top-20 right-10 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl'
                />
                <div
                    aria-hidden='true'
                    className='pointer-events-none absolute -bottom-24 left-10 -z-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl'
                />

                <div className='mx-auto max-w-7xl px-6 lg:px-8'>
                    <Link
                        to='/doctors'
                        className='inline-flex items-center gap-2 rounded-xl border border-base-300/80 bg-base-100/85 px-4 py-1.5 font-mulish text-xs font-semibold text-base-content/75 shadow-sm backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary'
                    >
                        <PiArrowLeftDuotone size={12} />
                        All doctors
                    </Link>
                </div>
            </section>

            {/* Main Profile + Sticky Booking Grid */}
            <section className='relative z-10 mx-auto -mt-16 max-w-7xl px-6 pb-24 lg:px-8'>
                <div className='grid items-start gap-6 lg:grid-cols-3'>
                    {/* Left 2 Columns: Profile, Bio, Weekly Schedule, Reviews */}
                    <div className='space-y-6 lg:col-span-2'>
                        {/* Hero Doctor Profile Card */}
                        <div className='card rounded-2xl border border-base-300/80 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)]'>
                            <div className='card-body gap-6 p-6 sm:flex-row sm:items-start sm:p-8'>
                                <div className='relative flex-none'>
                                    <DoctorAvatar
                                        name={doctor.name}
                                        imageUrl={doctor.image_url}
                                        size='lg'
                                    />
                                    <span
                                        title={
                                            doctor.is_available
                                                ? 'Accepting patients'
                                                : 'Unavailable'
                                        }
                                        className={`absolute right-1 bottom-1 h-4 w-4 rounded-full ring-2 ring-base-100 ${
                                            doctor.is_available
                                                ? 'bg-success'
                                                : 'bg-error'
                                        }`}
                                    />
                                </div>

                                <div className='min-w-0 flex-1'>
                                    <h1 className='font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                                        {doctor.name}
                                    </h1>

                                    <div className='mt-2.5 flex flex-wrap gap-2 font-mulish'>
                                        {doctor.specialty && (
                                            <span className='badge badge-soft badge-primary rounded-full px-3 py-2.5 text-xs font-semibold'>
                                                {doctor.specialty}
                                            </span>
                                        )}
                                        <span
                                            className={`badge badge-soft rounded-full px-3 py-2.5 text-xs font-semibold ${
                                                doctor.is_available
                                                    ? 'badge-success'
                                                    : 'badge-error'
                                            }`}
                                        >
                                            {doctor.is_available
                                                ? 'Accepting patients'
                                                : 'Currently unavailable'}
                                        </span>
                                    </div>

                                    <div className='mt-5 grid gap-3 rounded-xl bg-base-200/70 p-4 font-mulish text-sm text-base-content/70 sm:grid-cols-3'>
                                        <span className='inline-flex items-center gap-2'>
                                            <PiStarFill
                                                size={16}
                                                className='flex-none text-warning'
                                            />
                                            <span>
                                                <strong className='font-outfit text-base-content'>
                                                    {Number(
                                                        doctor.rating ?? 0,
                                                    ).toFixed(1)}
                                                </strong>{' '}
                                                ({doctor.reviews_count} reviews)
                                            </span>
                                        </span>

                                        <span className='inline-flex items-center gap-2'>
                                            <PiFirstAidKitFill
                                                size={16}
                                                className='flex-none text-primary/75'
                                            />
                                            <span>
                                                {doctor.experience_years} yrs
                                                experience
                                            </span>
                                        </span>

                                        {doctor.location && (
                                            <span className='inline-flex items-center gap-2'>
                                                <PiMapPinFill
                                                    size={16}
                                                    className='flex-none text-primary/75'
                                                />
                                                <span className='truncate'>
                                                    {doctor.location}
                                                </span>
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* About & Contact Card */}
                        <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                            <div className='card-body gap-4 p-6 sm:p-8'>
                                <h2 className='font-outfit text-xl font-bold text-base-content'>
                                    About
                                </h2>
                                <p className='whitespace-pre-line font-mulish text-sm leading-7 text-base-content/70'>
                                    {doctor.bio ||
                                        'No biography has been added yet.'}
                                </p>

                                <div className='mt-2 flex flex-wrap gap-3 border-t border-base-300/70 pt-4 font-mulish text-sm'>
                                    <span className='inline-flex items-center gap-2 rounded-xl bg-base-200/70 px-3.5 py-2 text-base-content/75'>
                                        <PiEnvelopeFill
                                            size={16}
                                            className='text-primary'
                                        />
                                        {doctor.email}
                                    </span>
                                    {doctor.phone && (
                                        <span className='inline-flex items-center gap-2 rounded-xl bg-base-200/70 px-3.5 py-2 text-base-content/75'>
                                            <PiPhoneFill
                                                size={16}
                                                className='text-primary'
                                            />
                                            {doctor.phone}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Weekly Schedule Card */}
                        <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                            <div className='card-body gap-4 p-6 sm:p-8'>
                                <div className='flex items-center justify-between gap-2'>
                                    <h2 className='font-outfit text-xl font-bold text-base-content'>
                                        Weekly schedule
                                    </h2>
                                    <span className='badge badge-ghost font-mulish text-xs'>
                                        {schedules.length} active day
                                        {schedules.length === 1 ? '' : 's'}
                                    </span>
                                </div>

                                {schedules.length === 0 ? (
                                    <p className='font-mulish text-sm text-base-content/60'>
                                        This doctor has not published any
                                        working hours yet.
                                    </p>
                                ) : (
                                    <div className='grid gap-3 sm:grid-cols-2'>
                                        {schedules.map((item) => (
                                            <div
                                                key={item.id}
                                                className='flex items-center justify-between gap-3 rounded-xl border border-base-300/70 bg-base-200/60 px-4 py-3 font-mulish text-sm transition-colors hover:border-primary/35'
                                            >
                                                <span className='font-outfit font-semibold text-base-content'>
                                                    {formatDayOfWeek(
                                                        item.day_of_week,
                                                    )}
                                                </span>
                                                <div className='text-right'>
                                                    <span className='inline-flex items-center gap-1.5 font-medium text-base-content/80'>
                                                        <PiClockFill
                                                            size={16}
                                                            className='text-xs text-primary'
                                                        />
                                                        {formatTimeRange(
                                                            item.start_time,
                                                            item.end_time,
                                                        )}
                                                    </span>
                                                    <p className='text-[11px] text-base-content/50'>
                                                        {
                                                            item.slot_duration_minutes
                                                        }{' '}
                                                        min slots
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Patient Reviews Card */}
                        <div className='card rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                            <div className='card-body gap-5 p-6 sm:p-8'>
                                <div className='flex flex-wrap items-center justify-between gap-2'>
                                    <h2 className='font-outfit text-xl font-bold text-base-content'>
                                        Patient reviews
                                    </h2>
                                    <span className='inline-flex items-center gap-1.5 rounded-xl border border-warning/25 bg-warning/10 px-3 py-1 font-outfit text-xs font-bold text-base-content'>
                                        <PiStarFill
                                            size={14}
                                            className='text-warning'
                                        />
                                        {Number(doctor.rating ?? 0).toFixed(1)}
                                        <span className='font-mulish font-normal text-base-content/60'>
                                            ({reviews.length}{' '}
                                            {reviews.length === 1
                                                ? 'review'
                                                : 'reviews'}
                                            )
                                        </span>
                                    </span>
                                </div>

                                {reviews.length === 0 ? (
                                    <div className='rounded-xl border border-dashed border-base-300 bg-base-200/40 p-6 text-center font-mulish'>
                                        <p className='text-sm text-base-content/60'>
                                            No patient reviews yet. Reviews
                                            appear here after completed
                                            consultations.
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        {/* 4-Criteria Average Breakdown */}
                                        {criteriaAverages && (
                                            <div className='grid gap-3 rounded-xl border border-base-300/70 bg-base-200/50 p-4 font-mulish sm:grid-cols-2'>
                                                {criteriaAverages.map(
                                                    (item) => (
                                                        <div
                                                            key={item.key}
                                                            className='space-y-1.5'
                                                        >
                                                            <div className='flex items-center justify-between text-xs'>
                                                                <span className='font-medium text-base-content/75'>
                                                                    {item.label}
                                                                </span>
                                                                <span className='font-outfit font-bold text-base-content'>
                                                                    {item.avg.toFixed(
                                                                        1,
                                                                    )}
                                                                    /5
                                                                </span>
                                                            </div>
                                                            <div className='h-1.5 w-full overflow-hidden rounded-full bg-base-300'>
                                                                <div
                                                                    className='h-full rounded-full bg-primary transition-all'
                                                                    style={{
                                                                        width: `${Math.min(100, (item.avg / 5) * 100)}%`,
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        )}

                                        {/* Individual Review List */}
                                        <div className='space-y-4'>
                                            {reviews.map((review) => {
                                                const patientName =
                                                    review.patient?.name ||
                                                    review.patient_name ||
                                                    'Verified Patient'

                                                return (
                                                    <div
                                                        key={review.id}
                                                        className='rounded-xl border border-base-300/70 bg-base-200/35 p-4 font-mulish'
                                                    >
                                                        <div className='flex items-start justify-between gap-3'>
                                                            <div className='flex items-center gap-3'>
                                                                <span className='flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary/10 font-outfit text-xs font-bold text-primary'>
                                                                    {initialsOf(
                                                                        patientName,
                                                                    )}
                                                                </span>
                                                                <div>
                                                                    <p className='font-outfit text-sm font-bold text-base-content'>
                                                                        {
                                                                            patientName
                                                                        }
                                                                    </p>
                                                                    {review.created_at && (
                                                                        <p className='text-xs text-base-content/50'>
                                                                            {formatDate(
                                                                                review.created_at.slice(
                                                                                    0,
                                                                                    10,
                                                                                ),
                                                                            )}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <span className='inline-flex items-center gap-1 rounded-lg bg-warning/15 px-2.5 py-1 font-outfit text-xs font-bold text-base-content'>
                                                                <PiStarFill
                                                                    size={13}
                                                                    className='text-warning'
                                                                />
                                                                {Number(
                                                                    review.rating ??
                                                                        0,
                                                                ).toFixed(1)}
                                                            </span>
                                                        </div>

                                                        {review.comment && (
                                                            <p className='mt-3 whitespace-pre-line text-sm leading-relaxed text-base-content/80'>
                                                                {review.comment}
                                                            </p>
                                                        )}

                                                        <div className='mt-3 flex flex-wrap gap-2 border-t border-base-300/60 pt-3'>
                                                            {CRITERIA.map(
                                                                (item) => (
                                                                    <span
                                                                        key={
                                                                            item.key
                                                                        }
                                                                        className='rounded-lg bg-base-100 px-2.5 py-1 text-[11px] font-medium text-base-content/70 ring-1 ring-base-300/70'
                                                                    >
                                                                        {
                                                                            item.label
                                                                        }
                                                                        :{' '}
                                                                        <strong className='font-outfit text-base-content'>
                                                                            {review[
                                                                                item
                                                                                    .key
                                                                            ] ??
                                                                                '-'}
                                                                            /5
                                                                        </strong>
                                                                    </span>
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Booking Sidebar Card */}
                    <aside>
                        <div className='card sticky top-24 rounded-2xl border border-base-300/80 bg-base-100 shadow-[0_8px_60px_0_rgba(32,168,111,0.14),0_12px_90px_0_rgba(32,168,111,0.1)]'>
                            <div className='card-body gap-5 p-6 sm:p-7'>
                                <div className='border-b border-base-300/70 pb-4'>
                                    <p className='font-mulish text-xs font-semibold uppercase tracking-wider text-base-content/50'>
                                        Consultation fee
                                    </p>
                                    <p className='mt-1 font-outfit text-4xl font-bold text-base-content'>
                                        ৳{doctor.consultation_fee}
                                        <span className='ml-1.5 font-mulish text-xs font-normal text-base-content/55'>
                                            / visit
                                        </span>
                                    </p>
                                </div>

                                <div className='flex items-start gap-3 rounded-xl bg-base-200/80 p-4 font-mulish text-sm'>
                                    <PiShieldPlusFill
                                        size={16}
                                        className='mt-0.5 flex-none text-primary'
                                    />
                                    <span className='text-base-content/75'>
                                        {doctor.free_cancellation
                                            ? 'Free cancellation available'
                                            : `Cancellation fee: ৳${doctor.cancellation_fee}`}
                                    </span>
                                </div>

                                {blockedForRole ? (
                                    <p className='rounded-xl bg-warning/15 p-4 font-mulish text-sm text-base-content/80'>
                                        Only patient accounts can book
                                        appointments.
                                    </p>
                                ) : canBook ? (
                                    <Link
                                        // to={`/book/${doctor.id}`}
                                        to={
                                            isAuthenticated
                                                ? `/book/${doctor.id}`
                                                : '/login'
                                        }
                                        state={
                                            isAuthenticated
                                                ? undefined
                                                : {
                                                      from: {
                                                          pathname: `/book/${doctor.id}`,
                                                      },
                                                  }
                                        }
                                        className='btn btn-primary h-12 w-full rounded-xl font-outfit text-base font-semibold shadow-md shadow-primary/20'
                                    >
                                        <PiCalendarCheckDuotone size={18} />
                                        Book appointment
                                    </Link>
                                ) : (
                                    <button
                                        type='button'
                                        disabled
                                        className='btn h-12 w-full rounded-xl font-outfit'
                                    >
                                        Booking unavailable
                                    </button>
                                )}

                                {!isAuthenticated && canBook && (
                                    <p className='text-center font-mulish text-xs text-base-content/55'>
                                        You will be asked to sign in before
                                        booking.
                                    </p>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    )
}

export default DoctorDetails
