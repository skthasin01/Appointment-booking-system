// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { FaEdit, FaSearch, FaStar, FaSyncAlt, FaTrash } from 'react-icons/fa';
// import toast from 'react-hot-toast';

// import { getDoctors } from '../../api/doctors';
// import { deleteReview, getAllReviews, updateReview } from '../../api/reviews';
// import ConfirmDialog from '../../components/admin/ConfirmDialog';
// import ModalShell from '../../components/admin/ModalShell';
// import ErrorState from '../../components/common/ErrorState';
// import { TableSkeleton } from '../../components/common/Skeletons';
// import SelectInput from '../../components/form/SelectInput';
// import SubmitButton from '../../components/form/SubmitButton';
// import TextArea from '../../components/form/TextArea';
// import TextInput from '../../components/form/TextInput';
// import { formatDate } from '../../utils/formatDate';
// import { getErrorToast } from '../../utils/getErrorMessage';

// const CRITERIA = [
//   { key: 'communication', label: 'Communication' },
//   { key: 'behavior', label: 'Behavior' },
//   { key: 'punctuality', label: 'Punctuality' },
//   { key: 'treatment_effectiveness', label: 'Treatment' },
// ];

// const Stars = ({ value }) => (
//   <span className="inline-flex items-center gap-1">
//     <FaStar className="text-warning" />
//     {Number(value ?? 0).toFixed(1)}
//   </span>
// );

// const EditReviewDialog = ({ review, onClose, onSaved }) => {
//   const [form, setForm] = useState({
//     communication: review.communication,
//     behavior: review.behavior,
//     punctuality: review.punctuality,
//     treatment_effectiveness: review.treatment_effectiveness,
//     comment: review.comment || '',
//   });
//   const [saving, setSaving] = useState(false);

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setSaving(true);
//     try {
//       const updated = await updateReview(review.id, {
//         communication: Number(form.communication),
//         behavior: Number(form.behavior),
//         punctuality: Number(form.punctuality),
//         treatment_effectiveness: Number(form.treatment_effectiveness),
//         comment: form.comment.trim(),
//       });
//       toast.success('Review updated');
//       onSaved(updated);
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the review', 'Could not update the review.'));
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <ModalShell
//       title={`Review #${review.id}`}
//       eyebrow={`By ${review.patient?.name || `patient #${review.patient_id}`}`}
//       onClose={saving ? () => {} : onClose}
//     >
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="grid gap-4 sm:grid-cols-2">
//           {CRITERIA.map(({ key, label }) => (
//             <SelectInput
//               key={key}
//               label={label}
//               value={form[key]}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, [key]: event.target.value }))
//               }
//             >
//               {[5, 4, 3, 2, 1].map((score) => (
//                 <option key={score} value={score}>
//                   {score} / 5
//                 </option>
//               ))}
//             </SelectInput>
//           ))}
//         </div>

//         <TextArea
//           label="Comment"
//           optional
//           rows={4}
//           maxLength={1000}
//           value={form.comment}
//           onChange={(event) => setForm((prev) => ({ ...prev, comment: event.target.value }))}
//         />

//         <div className="modal-action mt-2">
//           <button type="button" onClick={onClose} disabled={saving} className="btn btn-ghost">
//             Cancel
//           </button>
//           <SubmitButton loading={saving}>Save changes</SubmitButton>
//         </div>
//       </form>
//     </ModalShell>
//   );
// };

// const AdminReviews = () => {
//   const [reviews, setReviews] = useState([]);
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState('');
//   const [editing, setEditing] = useState(null);
//   const [removing, setRemoving] = useState(null);

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const [reviewData, doctorResult] = await Promise.all([
//         getAllReviews(),
//         getDoctors().catch(() => []), // names are optional — don't fail the page
//       ]);
//       setReviews(reviewData);
//       setDoctors(doctorResult);
//     } catch (err) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const doctorsById = useMemo(
//     () => Object.fromEntries(doctors.map((doctor) => [doctor.id, doctor])),
//     [doctors]
//   );

//   const filtered = useMemo(() => {
//     const term = search.trim().toLowerCase();
//     if (!term) return reviews;
//     return reviews.filter((review) =>
//       [
//         review.patient?.name,
//         doctorsById[review.doctor_id]?.name,
//         review.comment,
//         `#${review.id}`,
//       ]
//         .filter(Boolean)
//         .join(' ')
//         .toLowerCase()
//         .includes(term)
//     );
//   }, [reviews, search, doctorsById]);

//   const handleSaved = (updated) => {
//     setReviews((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
//     setEditing(null);
//   };

//   const handleDelete = async () => {
//     try {
//       await deleteReview(removing.id);
//       setReviews((prev) => prev.filter((item) => item.id !== removing.id));
//       toast.success('Review deleted');
//     } catch (err) {
//       toast.error(getErrorToast(err, 'the review', 'Could not delete the review.'));
//       throw err;
//     }
//   };

//   return (
//     <div className="card border border-base-300 bg-base-100 shadow-sm">
//       <div className="card-body gap-5 p-5">
//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <div>
//             <h1 className="text-lg font-semibold text-base-content">Reviews</h1>
//             <p className="text-sm text-base-content/60">
//               Edit or remove patient reviews. Doctor ratings update automatically.
//             </p>
//           </div>
//           <button
//             type="button"
//             onClick={load}
//             disabled={loading}
//             className="btn btn-ghost btn-sm"
//           >
//             <FaSyncAlt />
//             Refresh
//           </button>
//         </div>

//         <TextInput
//           label="Search"
//           icon={FaSearch}
//           value={search}
//           onChange={(event) => setSearch(event.target.value)}
//           placeholder="Patient, doctor, comment or #id"
//           containerClassName="max-w-md"
//         />

//         {loading ? (
//           <TableSkeleton rows={6} columns={6} label="Loading reviews" />
//         ) : error ? (
//           <ErrorState
//             error={error}
//             context="reviews"
//             fallback="We could not load the reviews."
//             onRetry={load}
//             compact
//           />
//         ) : filtered.length === 0 ? (
//           <p className="py-10 text-center text-sm text-base-content/60">
//             {reviews.length === 0 ? 'No reviews yet.' : 'No reviews match your search.'}
//           </p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>Doctor</th>
//                   <th>Patient</th>
//                   <th>Rating</th>
//                   <th>Comment</th>
//                   <th>Date</th>
//                   <th />
//                 </tr>
//               </thead>
//               <tbody>
//                 {filtered.map((review) => (
//                   <tr key={review.id} className="hover:bg-base-200/60">
//                     <td className="font-medium text-base-content">
//                       {doctorsById[review.doctor_id]?.name || `Doctor #${review.doctor_id}`}
//                     </td>
//                     <td>{review.patient?.name || `Patient #${review.patient_id}`}</td>
//                     <td className="whitespace-nowrap">
//                       <Stars value={review.rating} />
//                       <p className="text-xs text-base-content/50">
//                         C{review.communication} · B{review.behavior} · P{review.punctuality}{' '}
//                         · T{review.treatment_effectiveness}
//                       </p>
//                     </td>
//                     <td className="max-w-xs">
//                       <p className="line-clamp-2 text-sm text-base-content/70">
//                         {review.comment || '—'}
//                       </p>
//                     </td>
//                     <td className="whitespace-nowrap text-sm">
//                       {review.created_at ? formatDate(review.created_at.slice(0, 10)) : ''}
//                     </td>
//                     <td>
//                       <div className="flex items-center gap-1">
//                         <button
//                           type="button"
//                           onClick={() => setEditing(review)}
//                           className="btn btn-ghost btn-xs"
//                         >
//                           <FaEdit />
//                           Edit
//                         </button>
//                         <button
//                           type="button"
//                           onClick={() => setRemoving(review)}
//                           className="btn btn-ghost btn-xs text-error"
//                         >
//                           <FaTrash />
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {editing && (
//         <EditReviewDialog
//           review={editing}
//           onClose={() => setEditing(null)}
//           onSaved={handleSaved}
//         />
//       )}
//       {removing && (
//         <ConfirmDialog
//           title="Delete this review?"
//           message="The review is removed and the doctor's rating is recalculated. It cannot be undone."
//           confirmLabel="Yes, delete"
//           danger
//           onConfirm={handleDelete}
//           onClose={() => setRemoving(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default AdminReviews;

import { useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

import {
    PiArrowsClockwise,
    PiMagnifyingGlass,
    PiPencilLineFill,
    PiStarFill,
    PiTrashFill,
    PiXBold,
} from 'react-icons/pi'
import { getDoctors } from '../../api/doctors'
import { deleteReview, getAllReviews, updateReview } from '../../api/reviews'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import ModalShell from '../../components/admin/ModalShell'
import ErrorState from '../../components/common/ErrorState'
import { TableSkeleton } from '../../components/common/Skeletons'
import { formatDate } from '../../utils/formatDate'
import { getErrorToast } from '../../utils/getErrorMessage'

const CRITERIA = [
    { key: 'communication', label: 'Communication' },
    { key: 'behavior', label: 'Behavior' },
    { key: 'punctuality', label: 'Punctuality' },
    { key: 'treatment_effectiveness', label: 'Treatment' },
]

const Stars = ({ value }) => (
    <span className='badge badge-soft badge-warning gap-1 rounded-full px-2.5 py-2 font-outfit text-xs font-bold'>
        <PiStarFill size={14} className='text-[11px]' />
        {Number(value ?? 0).toFixed(1)}
    </span>
)

const EditReviewDialog = ({ review, onClose, onSaved }) => {
    const [form, setForm] = useState({
        communication: review.communication,
        behavior: review.behavior,
        punctuality: review.punctuality,
        treatment_effectiveness: review.treatment_effectiveness,
        comment: review.comment || '',
    })
    const [saving, setSaving] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setSaving(true)
        try {
            const updated = await updateReview(review.id, {
                communication: Number(form.communication),
                behavior: Number(form.behavior),
                punctuality: Number(form.punctuality),
                treatment_effectiveness: Number(form.treatment_effectiveness),
                comment: form.comment.trim(),
            })
            toast.success('Review updated')
            onSaved(updated)
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the review',
                    'Could not update the review.',
                ),
            )
        } finally {
            setSaving(false)
        }
    }

    return (
        <ModalShell
            title={`Review #${review.id}`}
            eyebrow={`By ${review.patient?.name || `patient #${review.patient_id}`}`}
            onClose={saving ? () => {} : onClose}
        >
            <form onSubmit={handleSubmit} className='space-y-4 font-mulish'>
                <div className='grid gap-3.5 sm:grid-cols-2'>
                    {CRITERIA.map(({ key, label }) => (
                        <fieldset
                            key={key}
                            className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'
                        >
                            <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                                {label}
                            </legend>
                            <select
                                aria-label={label}
                                value={form[key]}
                                onChange={(event) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        [key]: event.target.value,
                                    }))
                                }
                                className='w-full cursor-pointer bg-transparent text-sm text-base-content outline-none'
                            >
                                {[5, 4, 3, 2, 1].map((score) => (
                                    <option
                                        key={score}
                                        value={score}
                                        className='bg-base-100 text-base-content'
                                    >
                                        {score} / 5
                                    </option>
                                ))}
                            </select>
                        </fieldset>
                    ))}
                </div>

                <fieldset className='fieldset rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2.5 transition-colors focus-within:border-primary'>
                    <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                        Comment{' '}
                        <span className='font-normal text-base-content/45'>
                            (optional)
                        </span>
                    </legend>
                    <textarea
                        rows={4}
                        maxLength={1000}
                        value={form.comment}
                        onChange={(event) =>
                            setForm((prev) => ({
                                ...prev,
                                comment: event.target.value,
                            }))
                        }
                        placeholder='Patient review comment...'
                        className='w-full resize-none bg-transparent text-sm leading-6 text-base-content outline-none placeholder:text-base-content/40'
                    />
                </fieldset>

                <div className='modal-action mt-2 font-outfit'>
                    <button
                        type='button'
                        onClick={onClose}
                        disabled={saving}
                        className='btn btn-ghost rounded-xl'
                    >
                        Cancel
                    </button>
                    <button
                        type='submit'
                        disabled={saving}
                        className='btn btn-primary rounded-xl px-5 shadow-sm shadow-primary/20'
                    >
                        {saving ? (
                            <span className='loading loading-spinner loading-sm' />
                        ) : (
                            'Save changes'
                        )}
                    </button>
                </div>
            </form>
        </ModalShell>
    )
}

const AdminReviews = () => {
    const [reviews, setReviews] = useState([])
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState('')
    const [editing, setEditing] = useState(null)
    const [removing, setRemoving] = useState(null)

    const load = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const [reviewData, doctorResult] = await Promise.all([
                getAllReviews(),
                getDoctors().catch(() => []), // names are optional — don't fail the page
            ])
            setReviews(reviewData)
            setDoctors(doctorResult)
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        load()
    }, [load])

    const doctorsById = useMemo(
        () => Object.fromEntries(doctors.map((doctor) => [doctor.id, doctor])),
        [doctors],
    )

    const filtered = useMemo(() => {
        const term = search.trim().toLowerCase()
        if (!term) return reviews
        return reviews.filter((review) =>
            [
                review.patient?.name,
                doctorsById[review.doctor_id]?.name,
                review.comment,
                `#${review.id}`,
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase()
                .includes(term),
        )
    }, [reviews, search, doctorsById])

    const handleSaved = (updated) => {
        setReviews((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item)),
        )
        setEditing(null)
    }

    const handleDelete = async () => {
        try {
            await deleteReview(removing.id)
            setReviews((prev) => prev.filter((item) => item.id !== removing.id))
            toast.success('Review deleted')
        } catch (err) {
            toast.error(
                getErrorToast(
                    err,
                    'the review',
                    'Could not delete the review.',
                ),
            )
            throw err
        }
    }

    return (
        <div className='space-y-6 font-mulish'>
            {/* Page Heading + Refresh */}
            <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
                <div>
                    <p className='text-xs font-semibold uppercase tracking-wider text-primary'>
                        Moderation
                    </p>
                    <h1 className='mt-1 font-outfit text-2xl font-bold tracking-tight text-base-content sm:text-3xl'>
                        Reviews
                    </h1>
                    <p className='mt-1 text-sm text-base-content/60'>
                        Edit or remove patient reviews. Doctor ratings
                        recalculate automatically.
                    </p>
                </div>

                <button
                    type='button'
                    onClick={load}
                    disabled={loading}
                    className='btn btn-ghost btn-sm self-start rounded-xl border border-base-300 font-outfit text-base-content/75 hover:border-primary/40 hover:text-primary sm:self-auto'
                >
                    <PiArrowsClockwise
                        size={14}
                        className={`text-xs ${loading ? 'animate-spin' : ''}`}
                    />
                    Refresh
                </button>
            </div>

            {/* Search Card */}
            <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-4 shadow-sm sm:p-5'>
                <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                    <fieldset className='fieldset w-full max-w-md rounded-xl border border-base-content/25 px-3.5 pt-0.5 pb-2 transition-colors focus-within:border-primary'>
                        <legend className='fieldset-legend px-1.5 text-xs font-medium text-base-content/70'>
                            Search reviews
                        </legend>
                        <div className='flex items-center gap-2'>
                            <PiMagnifyingGlass
                                size={14}
                                className='flex-none text-xs text-base-content/45'
                            />
                            <input
                                type='text'
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder='Patient, doctor, comment or #id'
                                className='w-full min-w-0 bg-transparent text-sm text-base-content outline-none placeholder:text-base-content/40'
                            />
                            {search && (
                                <button
                                    type='button'
                                    onClick={() => setSearch('')}
                                    aria-label='Clear search'
                                    className='text-base-content/45 hover:text-error'
                                >
                                    <PiXBold className='text-xs' />
                                </button>
                            )}
                        </div>
                    </fieldset>

                    {!loading && !error && (
                        <p className='text-xs text-base-content/60'>
                            Showing{' '}
                            <span className='font-outfit text-sm font-bold text-base-content'>
                                {filtered.length}
                            </span>{' '}
                            of {reviews.length} reviews
                        </p>
                    )}
                </div>
            </div>

            {/* Table / Loading / Error / Empty */}
            {loading ? (
                <div className='card rounded-2xl border border-base-300/70 bg-base-100 p-5 shadow-sm'>
                    <TableSkeleton
                        rows={6}
                        columns={6}
                        label='Loading reviews'
                    />
                </div>
            ) : error ? (
                <ErrorState
                    error={error}
                    context='reviews'
                    fallback='We could not load the reviews.'
                    onRetry={load}
                    compact
                />
            ) : filtered.length === 0 ? (
                <div className='flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-base-300/70 bg-base-100 py-14 text-center shadow-sm'>
                    <span className='flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary'>
                        <PiStarFill size={14} />
                    </span>
                    <p className='font-outfit text-base font-bold text-base-content'>
                        {reviews.length === 0
                            ? 'No reviews yet'
                            : 'No reviews match your search'}
                    </p>
                    <p className='text-xs text-base-content/55'>
                        {reviews.length === 0
                            ? 'Patient reviews from completed visits will appear here.'
                            : 'Try clearing or adjusting your search query.'}
                    </p>
                </div>
            ) : (
                <div className='overflow-x-auto rounded-2xl border border-base-300/70 bg-base-100 shadow-sm'>
                    <table className='table font-mulish'>
                        <thead className='bg-base-200/75 text-xs uppercase tracking-wider text-base-content/60'>
                            <tr>
                                <th className='py-3.5'>Doctor</th>
                                <th className='py-3.5'>Patient</th>
                                <th className='py-3.5'>Rating</th>
                                <th className='py-3.5'>Comment</th>
                                <th className='py-3.5'>Date</th>
                                <th className='py-3.5 text-right'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-base-300/60'>
                            {filtered.map((review) => (
                                <tr
                                    key={review.id}
                                    className='transition-colors hover:bg-primary/5'
                                >
                                    <td className='font-outfit text-sm font-semibold text-base-content'>
                                        {doctorsById[review.doctor_id]?.name ||
                                            `Doctor #${review.doctor_id}`}
                                    </td>
                                    <td className='text-sm text-base-content/80'>
                                        {review.patient?.name ||
                                            `Patient #${review.patient_id}`}
                                    </td>
                                    <td className='whitespace-nowrap'>
                                        <Stars value={review.rating} />
                                        <p className='mt-1 text-[11px] text-base-content/55'>
                                            C{review.communication} · B
                                            {review.behavior} · P
                                            {review.punctuality} · T
                                            {review.treatment_effectiveness}
                                        </p>
                                    </td>
                                    <td className='max-w-xs'>
                                        <p className='line-clamp-2 text-sm text-base-content/75'>
                                            {review.comment || '—'}
                                        </p>
                                    </td>
                                    <td className='whitespace-nowrap text-xs font-medium text-base-content/65'>
                                        {review.created_at
                                            ? formatDate(
                                                  review.created_at.slice(
                                                      0,
                                                      10,
                                                  ),
                                              )
                                            : '—'}
                                    </td>
                                    <td>
                                        <div className='flex items-center justify-end gap-1 font-outfit'>
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    setEditing(review)
                                                }
                                                className='btn btn-ghost btn-xs rounded-lg text-primary hover:bg-primary/10'
                                            >
                                                <PiPencilLineFill
                                                    size={14}
                                                    className='text-[11px]'
                                                />
                                                Edit
                                            </button>
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    setRemoving(review)
                                                }
                                                className='btn btn-ghost btn-xs rounded-lg text-error hover:bg-error/10'
                                            >
                                                <PiTrashFill
                                                    size={14}
                                                    className='text-[10px]'
                                                />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modals */}
            {editing && (
                <EditReviewDialog
                    review={editing}
                    onClose={() => setEditing(null)}
                    onSaved={handleSaved}
                />
            )}
            {removing && (
                <ConfirmDialog
                    title='Delete this review?'
                    message="The review is removed and the doctor's rating is recalculated. It cannot be undone."
                    confirmLabel='Yes, delete'
                    danger
                    onConfirm={handleDelete}
                    onClose={() => setRemoving(null)}
                />
            )}
        </div>
    )
}

export default AdminReviews
